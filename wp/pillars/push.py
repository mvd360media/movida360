"""Publica contenido generado en WordPress sin pisar ediciones humanas.

Uso: python3 push.py <archivo.json> <ids.json> [--merged ID,ID] [--status publish|draft]

Antes de actualizar una página existente comprueba la última revisión: si su autor
no es el usuario de la API (Claude, id 2), se detiene, salvo que el ID se pase en
--merged (es decir, ya se han incorporado esos cambios al código fuente).
"""
import json, subprocess, sys

API = "https://movida360.eu/wp-json/wp/v2"
BOT = 2


def call(method, path, data=None):
    cmd = ["curl", "-s", "-X", method, API + path, "-H", "Content-Type: application/json"]
    if data is not None:
        cmd += ["--data-binary", "@-"]
    r = subprocess.run(cmd, input=json.dumps(data) if data is not None else None, capture_output=True, text=True)
    return json.loads(r.stdout)


def last_author(pid):
    revs = call("GET", f"/pages/{pid}/revisions?per_page=1&context=edit&_fields=author,date")
    return (revs[0]["author"], revs[0]["date"]) if revs else (BOT, None)


def main():
    src, idsfile = sys.argv[1], sys.argv[2]
    args = sys.argv[3:]
    merged = set()
    status = None
    if "--merged" in args:
        merged = {int(x) for x in args[args.index("--merged") + 1].split(",")}
    if "--status" in args:
        status = args[args.index("--status") + 1]
    ids = json.load(open(idsfile))
    blocked = []
    for pg in json.load(open(src)):
        pid = ids.get(pg["slug"])
        if not pid:
            print("sin ID, se omite:", pg["slug"])
            continue
        author, date = last_author(pid)
        if author != BOT and pid not in merged:
            blocked.append((pid, pg["slug"], date))
            continue
        body = {"content": pg["content"]}
        if status:
            body["status"] = status
        d = call("POST", f"/pages/{pid}?_fields=id,status,link", body)
        print("actualizada", d)
    for pid, slug, date in blocked:
        print(f"BLOQUEADA {pid} {slug}: edición humana del {date}. Incorpora sus cambios y usa --merged {pid}")
    sys.exit(1 if blocked else 0)


if __name__ == "__main__":
    main()
