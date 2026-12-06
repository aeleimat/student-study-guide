"""Kit sheet for site/biostatistics/lib/stats.js: screenshots of every panel and the replay check.

uv run --with playwright python tools/biostatistics/kit/shoot.py OUTDIR [--only PANEL] [--no-shots] [--browser chromium|firefox|both]

Serves the repo root on port 8792 (its own server), opens tools/biostatistics/kit/sheet.html, saves one PNG per panel
to OUTDIR (Chromium; with --browser firefox, Firefox; with both, Firefox's go to OUTDIR/firefox), prints console errors,
then runs window.replayCheck() in each browser (each piece posed at t1 then t2, fresh at t2, and stepped 0 → t2 at
1/60 s must give the same markup). Default --browser both.
"""
import asyncio, functools, http.server, os, sys, threading
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
PORT = 8792


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def end_headers(self):
            self.send_header('Cache-Control', 'no-store')
            super().end_headers()
    h = functools.partial(Quiet, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


async def run(pw, name, out, only, shots):
    br = await getattr(pw, name).launch()
    pg = await br.new_page(viewport={'width': 1600, 'height': 900})
    errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
    url = f'http://127.0.0.1:{PORT}/tools/biostatistics/kit/sheet.html' + (f'?only={only}' if only else '')
    await pg.goto(url)
    await pg.wait_for_timeout(800)
    print(f'[{name}] title:', await pg.title())
    for e in errs:
        print(f'[{name}] console:', e)
    if shots:
        os.makedirs(out, exist_ok=True)
        ids = await pg.eval_on_selector_all('.panel', 'els => els.map(e => e.id)')
        for i in ids:
            await pg.locator('#' + i).screenshot(path=os.path.join(out, i + '.png'))
        print(f'[{name}]', len(ids), 'panels saved to', out)
    if not only:
        bad = await pg.evaluate('replayCheck()')
        n = await pg.evaluate('KIT_CASES.length')
        print(f'[{name}] replay check ({n} cases):', 'all identical' if not bad else f'{len(bad)} differences')
        for b in bad:
            print(' -', b[:700])
    await br.close()


async def main():
    sys.stdout.reconfigure(encoding='utf-8')
    args = sys.argv[1:]
    out = args[0] if args and not args[0].startswith('--') else '.'
    only = args[args.index('--only') + 1] if '--only' in args else None
    which = args[args.index('--browser') + 1] if '--browser' in args else 'both'
    shots = '--no-shots' not in args
    srv = serve()
    async with async_playwright() as pw:
        if which in ('chromium', 'both'):
            await run(pw, 'chromium', out, only, shots)
        if which in ('firefox', 'both'):
            await run(pw, 'firefox', out if which == 'firefox' else os.path.join(out, 'firefox'), only, shots and which == 'firefox')
    srv.shutdown()


asyncio.run(main())
