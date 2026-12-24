"use strict";

const Pictures = {
  db: null,
  saved: new Map(),
  limit: 1000,
  note: "",

  key(variant) {
    const own = Archive.owned(variant);
    return !this.saved.has(own) && this.saved.has(variant.name) ? variant.name : own;
  },

  own() {
    return [...this.saved].filter(([key]) => !key.startsWith("game:"));
  },

  game(variant) {
    return this.source(`game:${Archive.owned(variant)}`);
  },

  url(variant) {
    return this.source(this.key(variant));
  },

  source(key) {
    const item = this.saved.get(key);
    if (!item) return "";
    item.url ||= URL.createObjectURL(item.blob);
    return item.url;
  },

  finish(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  commit(action) {
    return new Promise((resolve, reject) => {
      const work = this.db.transaction("pictures", "readwrite");
      work.oncomplete = resolve;
      work.onerror = () => reject(work.error);
      work.onabort = () => reject(work.error);
      action(work.objectStore("pictures"));
    });
  },

  async start() {
    try {
      const request = indexedDB.open("order-of-battle", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("pictures");
      this.db = await this.finish(request);
      const store = this.db.transaction("pictures").objectStore("pictures");
      const [keys, blobs] = await Promise.all([this.finish(store.getAllKeys()), this.finish(store.getAll())]);
      keys.forEach((key, i) => this.saved.set(key, { blob: blobs[i] }));
    } catch {
      this.db = null;
    }
  },

  keep(key, blob) {
    this.forget(key);
    this.saved.set(key, { blob });
  },

  forget(key) {
    const old = this.saved.get(key);
    if (old?.url) URL.revokeObjectURL(old.url);
    this.saved.delete(key);
  },

  async shrink(file) {
    const image = await createImageBitmap(file);
    const scale = Math.min(1, this.limit / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const brush = canvas.getContext("2d");
    brush.fillStyle = "#fff";
    brush.fillRect(0, 0, canvas.width, canvas.height);
    brush.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    const blob = await new Promise((resolve) => { canvas.toBlob(resolve, "image/jpeg", 0.85); });
    if (!blob) throw new Error("empty picture");
    return blob;
  },

  async add(key, file) {
    document.querySelector("[data-picture] [role=status]").textContent = "Saving…";
    const blob = await this.shrink(file).catch(() => null);
    if (!blob) return "This browser cannot read that file as a picture. Try a JPG or PNG.";
    try {
      await this.commit((store) => store.put(blob, key));
    } catch {
      return "The picture was not saved. This browser's storage may be full.";
    }
    this.keep(key, blob);
    navigator.storage?.persist?.().catch(() => null);
    return "Picture saved in this browser.";
  },

  async remove(key) {
    try {
      await this.commit((store) => store.delete(key));
    } catch {
      return "The picture was not removed. Reload the page and try again.";
    }
    this.forget(key);
    return "Picture removed.";
  },

  read(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  },

  async backup() {
    const parts = [];
    for (const [key, { blob }] of this.own()) parts.push(`${parts.length ? ",\n" : "{\n"}${JSON.stringify(key)}: ${JSON.stringify(await this.read(blob))}`);
    const url = URL.createObjectURL(new Blob([...parts, "\n}\n"], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "order-of-battle-pictures.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return "Backup file downloaded.";
  },

  async restore(file) {
    try {
      const entries = Object.entries(JSON.parse(await file.text()));
      if (!entries.length || !entries.every(([, data]) => /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/]+=*$/.test(data))) throw new Error("wrong file");
      const items = entries.map(([key, data]) => {
        const [head, body] = data.split(",");
        return [key, new Blob([Uint8Array.from(atob(body), (c) => c.charCodeAt(0))], { type: head.slice(5, -7) })];
      });
      await this.commit((store) => items.forEach(([key, blob]) => store.put(blob, key)));
      items.forEach(([key, blob]) => this.keep(key, blob));
      return `Pictures loaded: ${items.length}.`;
    } catch {
      return "No pictures were loaded. Choose a backup file made by this site.";
    }
  },

  async clearGame() {
    const keys = [...this.saved.keys()].filter((key) => key.startsWith("game:"));
    try {
      await this.commit((store) => keys.forEach((key) => store.delete(key)));
    } catch {
      return "The game pictures were not removed. Reload the page and try again.";
    }
    keys.forEach((key) => this.forget(key));
    return "Game pictures removed.";
  },

  search(variant, type) {
    const words = `${variant.name.replace(/[()/]/g, " ")} ${App.nation.name.replace(/\(.*?\)/g, " ")} ${type}`.replace(/\s+/g, " ").trim();
    return `https://www.google.com/search?udm=2&q=${encodeURIComponent(words)}`;
  },

  encyclopedia(variant) {
    if (!/^(medium_tank|light_tank|artillery_chassis|heavy_util|util_vehicle|Heavy_Anti|IFV|APC|Rec_tank)/i.test(variant.design)) return "";
    const words = variant.name.replace(/\(.*?\)/g, " ").split(" / ")[0].trim();
    return `https://tanks-encyclopedia.com/?s=${encodeURIComponent(words)}`;
  },

  controls(variant, type, fiction) {
    if (!this.db) return "";
    const e = Archive.escape;
    const own = this.saved.has(this.key(variant));
    const button = "cursor-pointer border border-seam bg-deck px-3 py-1 text-sm hover:bg-plate";
    const count = this.own().length;
    const link = (url, label) => url ? `<a href="${e(url)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1 text-sm text-line underline">${label}</a>` : "";
    const text = this.note;
    this.note = "";
    return `<div data-picture="${e(this.key(variant))}" class="mt-2">
<div class="flex flex-wrap items-center gap-2"><button type="button" data-add class="${button}">${own ? "Change my picture" : "Add my own picture"}</button>
${own ? `<button type="button" data-remove class="${button}">Remove my picture</button>` : ""}
${fiction ? "" : link(this.search(variant, type), "Find photos") + link(this.encyclopedia(variant), "Tank Encyclopedia")}</div>
<p class="mt-1 text-xs leading-relaxed text-dust">Or copy a picture anywhere and paste it here with Ctrl+V. It stays in this browser and is not uploaded.</p>
<p role="status" class="text-sm text-brass">${e(text)}</p>
<details class="mt-1"><summary class="cursor-pointer text-sm text-line">Back up my pictures (${count})</summary><p class="mt-2 max-w-prose text-xs leading-relaxed text-dust">Pictures are lost if you clear this browser's data. A backup file keeps them safe and moves them to another browser or device.</p><div class="mt-2 flex flex-wrap gap-2">${count ? `<button type="button" data-backup class="${button}">Download backup</button>` : ""}<button type="button" data-restore class="${button}">Load backup</button>${this.saved.size > count ? `<button type="button" data-clear-game class="${button}">Remove game pictures</button>` : ""}</div></details>
<input type="file" accept="image/*" data-file hidden><input type="file" accept=".json,application/json" data-archive hidden></div>`;
  },

  async show(note, focus) {
    this.note = note;
    await App.render();
    if (focus) document.querySelector(`[data-picture] ${focus}`)?.focus({ preventScroll: true });
  },

  image(transfer) {
    return [...(transfer?.files || [])].find((file) => file.type.startsWith("image/"));
  },

  listen(main) {
    const box = () => main.querySelector("[data-picture]");
    main.addEventListener("click", async (event) => {
      const area = event.target.closest("[data-picture]");
      if (!area) return;
      if (event.target.closest("[data-add]")) area.querySelector("[data-file]").click();
      if (event.target.closest("[data-restore]")) area.querySelector("[data-archive]").click();
      if (event.target.closest("[data-remove]")) await this.show(await this.remove(area.dataset.picture), "[data-add]");
      if (event.target.closest("[data-clear-game]")) await this.show(await this.clearGame(), "summary");
      if (event.target.closest("[data-backup]")) area.querySelector("[role=status]").textContent = await this.backup();
    });
    main.addEventListener("change", async (event) => {
      const area = event.target.closest("[data-picture]");
      const [file] = event.target.files || [];
      if (!area || !file) return;
      if (event.target.matches("[data-file]")) await this.show(await this.add(area.dataset.picture, file), "[data-add]");
      if (event.target.matches("[data-archive]")) await this.show(await this.restore(file), "summary");
    });
    document.addEventListener("paste", async (event) => {
      const area = box();
      const file = this.image(event.clipboardData);
      if (!area || !file) return;
      event.preventDefault();
      await this.show(await this.add(area.dataset.picture, file), "[data-add]");
    });
    main.addEventListener("dragover", (event) => {
      if (box() && event.dataTransfer.types.includes("Files")) event.preventDefault();
    });
    main.addEventListener("drop", async (event) => {
      const area = box();
      if (!area || !event.dataTransfer.types.includes("Files")) return;
      event.preventDefault();
      const file = this.image(event.dataTransfer);
      await this.show(file ? await this.add(area.dataset.picture, file) : "That is not a picture file.", "[data-add]");
    });
  },
};
