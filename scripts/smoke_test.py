"""Automatický proklik sestavené aplikace (dist/www/index.html) ve WebView2.
Pro každý předmět: otevře ho, dokončí test, zkontroluje výsledek a Learning. Exit 1 při chybě.
Spuštění:  uv run --no-project --python 3.13 --with pywebview python scripts/smoke_test.py
"""
import json
import os
import sys
import threading
import time

import webview

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = os.path.join(ROOT, "dist", "www", "index.html")
report = {"ok": False}


def js(w, code, wait=0.25):
    r = w.evaluate_js(code)
    time.sleep(wait)
    return r


def run(w):
    try:
        time.sleep(2)
        js(w, "window.__errs=[];window.addEventListener('error',e=>__errs.push(e.message));")
        ids = json.loads(js(w, "JSON.stringify(SUBJECTS.map(s=>s.id))"))
        report["subjects"] = {}
        for sid in ids:
            js(w, f"localStorage.clear();location.hash='#/s/{sid}'")
            js(w, "document.querySelector('#mode button[data-m=\"learn\"]').click();document.querySelector('#bStart').click()")
            n = js(w, "T.items.length")
            for _ in range(n):
                js(w, "document.querySelectorAll('#opts .opt')[0].click();document.querySelector('#bNext').click()", 0.05)
            time.sleep(0.4)
            res = json.loads(js(w, "JSON.stringify({hash:location.hash,pct:document.querySelector('#rPct').textContent,rev:document.querySelectorAll('#rev .ri').length})"))
            js(w, f"location.hash='#/s/{sid}/learn'")
            cards = js(w, "document.querySelectorAll('#learnBody .lc').length")
            js(w, "location.hash='#/'")
            seen = js(w, "document.querySelector('.subj-stats').textContent")
            # zkouška nanečisto: 5 otázek, odpověď jen na první, odevzdat → vyhodnocení s 4 nezodpovězenými
            js(w, f"location.hash='#/s/{sid}';")
            js(w, "document.querySelector('#cnt button[data-n=\"10\"]').click();document.querySelector('#cntIn').value='5';"
                  "document.querySelector('#cntIn').dispatchEvent(new Event('input',{bubbles:true}));"
                  "document.querySelector('#mode button[data-m=\"exam\"]').click();document.querySelector('#bStart').click()")
            js(w, "document.querySelectorAll('#opts .opt')[0].click();document.querySelector('#bSubmit').click()", 0.4)
            js(w, "document.querySelector('#dlgOk').click()", 0.5)
            ex = json.loads(js(w, "JSON.stringify({hash:location.hash,none:document.querySelectorAll('#rev .a.none').length,hist:JSON.parse(localStorage.getItem('biflovna.hist.'+S.id)||'[]').length})"))
            js(w, "location.hash='#/'")
            report["subjects"][sid] = {"questions": n, "result": res, "learnCards": cards, "home": seen, "exam": ex}
            assert res["hash"].endswith("/result") and res["rev"] == n, f"{sid}: výsledek nesedí {res}"
            assert ex["hash"].endswith("/result") and ex["none"] == 4 and ex["hist"] == 2, f"{sid}: zkouška nesedí {ex}"
        report["errors"] = json.loads(js(w, "JSON.stringify(__errs)"))
        report["ok"] = not report["errors"]
    except Exception as e:  # noqa: BLE001
        report["exception"] = str(e)
    finally:
        w.destroy()


# mimo obrazovku a s pojistkou: kdyby se WebView zaseklo, uživateli nesmí zůstat viset prázdné okno
threading.Timer(120, lambda: (print(json.dumps({**report, "exception": "časový limit 120 s"}, ensure_ascii=False), flush=True), os._exit(2))).start()
w = webview.create_window("smoke", url=URL, width=1000, height=800, x=-3000, y=0)
webview.start(run, w, private_mode=True)
print(json.dumps(report, ensure_ascii=False, indent=1), flush=True)
os._exit(0 if report["ok"] else 1)                     # os._exit: neběží dál vlákno s časovým limitem
