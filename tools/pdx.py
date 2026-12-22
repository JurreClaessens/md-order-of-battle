import re

TOK = re.compile(r'"[^"]*"|[{}=<>]|[^\s{}=<>"#]+|#[^\n]*')


def tokenize(text):
    for m in TOK.finditer(text):
        t = m.group(0)
        if t.startswith('#'):
            continue
        yield t


def parse(text):
    toks = list(tokenize(text))
    pos = 0

    def block():
        nonlocal pos
        items = []
        while pos < len(toks):
            t = toks[pos]
            if t == '}':
                pos += 1
                return items
            pos += 1
            if pos < len(toks) and toks[pos] in ('=', '<', '>'):
                pos += 1
                if pos < len(toks) and toks[pos] == '{':
                    pos += 1
                    items.append((t, block()))
                else:
                    items.append((t, toks[pos].strip('"') if pos < len(toks) else None))
                    pos += 1
            elif t == '{':
                items.append((None, block()))
            else:
                items.append((None, t.strip('"')))
        return items

    return block()


def get(items, key, default=None):
    for k, v in items:
        if k == key:
            return v
    return default


def get_all(items, key):
    return [v for k, v in items if k == key]


def as_dict(items):
    d = {}
    for k, v in items:
        if k is None:
            continue
        d[k] = to_py(v)
    return d


def to_py(v):
    if isinstance(v, list):
        if all(k is None for k, _ in v):
            return [to_py(x) for _, x in v]
        return as_dict(v)
    try:
        f = float(v)
        return int(f) if f.is_integer() and '.' not in v else f
    except (TypeError, ValueError):
        return v
