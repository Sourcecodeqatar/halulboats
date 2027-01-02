from playwright.sync_api import sync_playwright
import sys
src, out = sys.argv[1], sys.argv[2]
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport={'width':1240,'height':1754})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://'+src); pg.wait_for_timeout(2500)
    try: pg.wait_for_function("document.fonts.ready.then(()=>true)", timeout=8000)
    except Exception: pass
    pg.wait_for_timeout(1200)
    bad = pg.evaluate("Array.from(document.images).filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src'))")
    over = pg.evaluate("""Array.from(document.querySelectorAll('.page')).map((s,i)=>{
        const r=s.getBoundingClientRect();
        let worst=0;
        s.querySelectorAll('*').forEach(el=>{const e=el.getBoundingClientRect();
          if(e.bottom>r.bottom-2) worst=Math.max(worst, Math.round(e.bottom-r.bottom));});
        return worst? [i+1,worst]:null}).filter(Boolean)""")
    print('pages in DOM:', pg.evaluate("document.querySelectorAll('.page').length"))
    print('broken images:', bad or 'none')
    print('content overflowing its page:', over or 'none')
    pg.pdf(path=out, format='A4', print_background=True,
           margin={'top':'0','right':'0','bottom':'0','left':'0'})
    b.close()
print('ERRORS:', errs or 'none')
