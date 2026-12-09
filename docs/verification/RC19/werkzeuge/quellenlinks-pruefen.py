"""Prüft alle Quellen-URLs veröffentlichter Aufgaben auf Erreichbarkeit.

Aufruf: python docs/verification/RC19/werkzeuge/quellenlinks-pruefen.py [Ausgabe.json]
Optional: Umgebungsvariable SSL_CERT_FILE für ein eigenes CA-Bundle.
Status 403/429/401 bedeutet meist Bot-Schutz der Website, nicht zwingend einen toten Link.
"""
import collections, concurrent.futures as cf, glob, json, os, ssl, sys, urllib.request, urllib.error

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
H = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
     "Accept": "text/html,application/xhtml+xml,application/pdf,*/*", "Accept-Language": "de,en;q=0.8"}
cafile = os.environ.get("SSL_CERT_FILE")
CTX = ssl.create_default_context(cafile=cafile) if cafile else ssl.create_default_context()

def collect():
    urls = collections.defaultdict(list)
    for f in sorted(glob.glob(os.path.join(ROOT, "public/content/*/*/tasks.json"))):
        data = json.load(open(f, encoding="utf-8"))
        for t in (data["tasks"] if isinstance(data, dict) else data):
            if t.get("status", "published") != "published":
                continue
            for s in t.get("sources") or []:
                if s.get("url"):
                    urls[s["url"]].append(t["id"])
    return urls

def check(u):
    for method in ("HEAD", "GET"):
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, headers=H, method=method), timeout=30, context=CTX)
            return u, r.status, r.geturl()
        except urllib.error.HTTPError as e:
            if method == "GET":
                return u, e.code, ""
        except Exception as e:  # noqa: BLE001
            if method == "GET":
                return u, "ERR " + type(e).__name__, ""

if __name__ == "__main__":
    urls = collect()
    with cf.ThreadPoolExecutor(8) as ex:
        res = list(ex.map(check, sorted(urls)))
    out = [{"url": u, "status": s, "finalUrl": f, "tasks": urls[u]} for u, s, f in res]
    if len(sys.argv) > 1:
        json.dump(out, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    c = collections.Counter(str(r["status"]) for r in out)
    print(f"{len(out)} eindeutige Quellen-URLs: " + ", ".join(f"{k}: {v}" for k, v in c.most_common()))
    for r in out:
        if r["status"] != 200:
            print(r["status"], r["url"])
