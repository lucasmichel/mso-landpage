"""Chrome already installed on Mint; no Python/Node packages required."""
import base64
import json
import os
from pathlib import Path
import signal
import subprocess
import sys
import tempfile
import time
from urllib.request import Request, urlopen

url, label = sys.argv[1:3]
qa = Path("node_modules/.cache/mso-landing-qa").resolve()
qa.mkdir(parents=True, exist_ok=True)
chrome_env = dict(os.environ)
profile = tempfile.mkdtemp(prefix="chrome-", dir=qa)
chrome = subprocess.Popen(
    ["bash", "-c", 'exec google-chrome "$@" 3<&0 4>&1 >/dev/null', "chrome",
     "--headless", "--disable-background-networking", "--no-first-run",
     "--no-default-browser-check", "--remote-debugging-pipe",
     f"--user-data-dir={profile}", "about:blank"],
    stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
    env=chrome_env
)
signal.alarm(155)
next_id = 0
errors = []
failed = []
session = None

def rpc(method, params=None, use_page=False):
    global next_id
    next_id += 1
    mid = next_id
    req = {"id": mid, "method": method, "params": params or {}}
    if use_page:
        req["sessionId"] = session
    chrome.stdin.write(json.dumps(req).encode() + b"\0")
    chrome.stdin.flush()
    while True:
        buf = bytearray()
        while (char := chrome.stdout.read(1)) != b"\0":
            if not char:
                raise RuntimeError("Chrome encerrou antes da resposta")
            buf.extend(char)
        msg = json.loads(buf)
        typ = msg.get("method")
        p = msg.get("params", {})
        if typ == "Runtime.exceptionThrown":
            errors.append(p["exceptionDetails"].get("exception", {}).get("description", p["exceptionDetails"].get("text")))
        if typ == "Runtime.consoleAPICalled" and p["type"] == "error":
            errors.append(" ".join(str(x.get("value", x.get("description", ""))) for x in p["args"]))
        if typ == "Log.entryAdded" and p["entry"]["level"] == "error":
            errors.append(p["entry"]["text"])
        if typ == "Network.responseReceived" and p["response"]["status"] >= 400:
            failed.append([p["response"]["status"], p["response"]["url"]])
        if msg.get("id") == mid:
            if "error" in msg:
                raise RuntimeError(msg["error"])
            return msg.get("result", {})

def ev(js):
    v = rpc("Runtime.evaluate", {"expression": js, "returnByValue": True, "awaitPromise": True}, True)
    if "exceptionDetails" in v:
        raise RuntimeError(v["exceptionDetails"])
    return v.get("result", {}).get("value")

DOM = """(() => {
 const q=s=>document.querySelector(s), rect=e=>{const r=e.getBoundingClientRect();
 return {x:Math.round(r.x), right:Math.round(r.right), y:Math.round(r.y),
 bottom:Math.round(r.bottom), w:Math.round(r.width), h:Math.round(r.height)}};
 const box=s=>q(s)?rect(q(s)):null;
 const css=(s,p)=>q(s)?getComputedStyle(q(s))[p]:null;
 let eff=[];
 for(const s of [".hero__description",".step p",".feature p",".site-footer", ".homologation-banner"]){
  for(const e of document.querySelectorAll(s)){
   const c=getComputedStyle(e);
   const ancestors=[];
   for(let n=e;n&&ancestors.length<7;n=n.parentElement){
    const a=getComputedStyle(n);
    if(a.backgroundImage!=="none"||a.backgroundColor!=="rgba(0, 0, 0, 0)") ancestors.push([a.backgroundColor,a.backgroundImage]);
   }
   eff.push([s,c.color,ancestors]);
  }
 }
return {
 title:document.title, description:q('meta[name="description"]')?.content,
 robots:q('meta[name="robots"]')?.content, og:q('meta[property="og:title"]')?.content,
 hml:q('.homologation-banner')?.innerText||null,
 local:q('.location-line')?.innerText, audience:q('#para-quem')?.innerText,
 footer:q('footer')?.innerText, width:innerWidth, scrollWidth:document.documentElement.scrollWidth,
 header:box('.site-header'), hero:box('.hero'), features:[box('#como-funciona'),box('#para-quem')], h1:box('h1'), cta:box('.button--primary'),
 art:box('.hero-art'), services:box('#servicos'),
 menu:[...document.querySelectorAll('.main-nav a')].map(rect),
 motion:{ art:css('.hero-art','animationDuration'), copy:css('.hero h1','animationDuration'),
  reduced:matchMedia('(prefers-reduced-motion: reduce)').matches },
 links:[...document.links].map(a=>[a.getAttribute('href'),
  !a.hash || !a.getAttribute('href').startsWith('#') || !!document.getElementById(decodeURIComponent(a.hash.slice(1)))]),
 eff
 };
})()"""

def sample_contrast():
    from io import BytesIO
    from PIL import Image
    from math import ceil, floor
    targets = ".main-nav a,.location-line,.hero__description,.step p,.feature .section-intro p,.feature li,.site-footer .wordmark,.homologation-banner"
    count = ev(f"document.querySelectorAll({json.dumps(targets)}).length")
    results = []
    def lum(rgb):
        f=lambda v: v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
        return sum(w*f(v/255) for w,v in zip((.2126,.7152,.0722),rgb))
    for i in range(count):
        target=f"document.querySelectorAll({json.dumps(targets)})[{i}]"
        ev(f"({target}).scrollIntoView({{block:'center',behavior:'instant'}})")
        time.sleep(.13)
        box = ev(f"""(() => {{
         const e={target}, c=getComputedStyle(e), walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT), rects=[];
         while(walker.nextNode()){{
          const node=walker.currentNode; if(!node.textContent.trim()) continue;
          const r=new Range(); r.selectNodeContents(node);
          for(const b of r.getClientRects()) if(b.width&&b.height) rects.push([b.left,b.top,b.right,b.bottom]);
         }}
         e.style.setProperty('-webkit-text-fill-color','transparent','important');
         return {{name:e.innerText.slice(0,48),fg:c.color,rects}};
        }})()""")
        data = rpc("Page.captureScreenshot",{"format":"png","captureBeyondViewport":False},True)
        ev(f"({target}).style.removeProperty('-webkit-text-fill-color')")
        if not box["rects"]:
            continue
        import re
        rgb = [int(x) for x in re.findall(r"\d+",box["fg"])[:3]]
        fg = lum(rgb)
        im = Image.open(BytesIO(base64.b64decode(data["data"]))).convert("RGB")
        best = float("inf")
        for x1,y1,x2,y2 in box["rects"]:
            x1=max(0,ceil(x1)); y1=max(0,ceil(y1)); x2=min(im.width,floor(x2)); y2=min(im.height,floor(y2))
            if x2<=x1 or y2<=y1: continue
            for px in set(im.crop((x1,y1,x2,y2)).getdata()):
                bg=lum(px)
                best=min(best,(max(bg,fg)+.05)/(min(bg,fg)+.05))
        if best!=float("inf"):
            results.append([box["name"],best])
    ev("window.scrollTo({top:0,behavior:'instant'})")
    return results

def touch(selector):
    x,y = ev(f"""(() => {{const e=document.querySelector({json.dumps(selector)});
     e.scrollIntoView({{block:'nearest',behavior:'instant'}});
     const r=e.getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2];}})()""")
    rpc("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":x,"y":y}]},True)
    rpc("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]},True)

def test_mobile():
    ev("""window.__qaClick = null;
      document.querySelector('.button--primary').addEventListener('click', e => {
        e.preventDefault();
        window.__qaClick = {host:new URL(e.currentTarget.href).hostname, valid:/^\/[0-9]+$/.test(new URL(e.currentTarget.href).pathname), trusted:e.isTrusted};
      }, {once:true});""")
    touch(".button--primary")
    cta = ev("window.__qaClick")
    touch('.main-nav a[href="#servicos"]')
    for _ in range(20):
        if ev("location.hash === '#servicos' && document.querySelector('#servicos').getBoundingClientRect().top < innerHeight"):
            return {"whatsapp":cta,"navigation":"#servicos"}
        time.sleep(.10)
    return {"whatsapp":cta,"navigation":None}

try:
    target = rpc("Target.createTarget", {"url": "about:blank"})
    session = rpc("Target.attachToTarget", {"targetId": target["targetId"], "flatten": True})["sessionId"]
    for domain in ["Page", "Runtime", "Log", "Network"]:
        rpc(domain+".enable", use_page=True)
    # Impede tráfego externo de rastreio durante o teste; a página testada é loopback.
    rpc("Network.setBlockedURLs", {"urls": ["https://*"]}, True)
    viewports = [(360, 740), (390, 844), (1440, 900)]
    out = {"url":url,"viewports":[]}
    with urlopen(Request(url.rstrip("/")+"/robots.txt", headers={"User-Agent":"Chrome QA"}),timeout=8) as res:
        out["robots_txt"] = res.read().decode()
    for width,height in viewports:
        rpc("Emulation.setDeviceMetricsOverride",{"width":width,"height":height,"deviceScaleFactor":1,"mobile":width<700},True)
        rpc("Emulation.setTouchEmulationEnabled",{"enabled":width<700},True)
        rpc("Emulation.setEmulatedMedia",{"features":[{"name":"prefers-reduced-motion","value":"reduce"}]},True)
        errors.clear()
        failed.clear()
        rpc("Page.navigate", {"url":url}, True)
        for i in range(35):
            time.sleep(.1)
            if ev("document.readyState === 'complete' && !!document.querySelector('h1')"):
                break
        time.sleep(.5)
        row = ev(DOM)
        shot = rpc("Page.captureScreenshot",{"format":"png","captureBeyondViewport":False},True)
        (qa/f"{label}-{width}.png").write_bytes(base64.b64decode(shot["data"]))
        row["contrast"] = sample_contrast()
        if width<700:
            row["touch"] = test_mobile()
        row.update(height=height, errors=list(dict.fromkeys(errors)), failed=list(failed))
        out["viewports"].append(row)
    (qa/f"{label}.json").write_text(json.dumps(out, ensure_ascii=False, indent=2)+"\n")
    print(json.dumps(out, ensure_ascii=False))
    sys.exit(1 if any(r["errors"] or r["failed"] or not all(x[1] for x in r["links"]) for r in out["viewports"]) else 0)
finally:
    chrome.terminate()
    chrome.wait(timeout=10)
