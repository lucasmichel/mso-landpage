#!/usr/bin/env bash
# QA em contêineres descartáveis de loopback, sem alterar o serviço em execução.
set -euo pipefail
export DOCKER_CONTEXT=rootless MSO_WSL_ROOTLESS=1
cycle="$1"
qa=node_modules/.cache/mso-landing-qa
mkdir -p "$qa"
docker compose config --quiet
echo COMPOSE_CONFIG_EXIT=0
docker build --quiet -t "mso-landpage-audit:$cycle" -f docker/Dockerfile .
echo BUILD_EXIT=0
docker run --rm --user 0:0 -v "$PWD:/work" -w /work node:24-bookworm-slim sh -ec 'npm install --global pnpm@12.3.4 >/dev/null 2>&1; pnpm typecheck --incremental false'
echo TYPECHECK_EXIT=0
name="mso-landpage-qa-$cycle"
trap 'docker stop "$name-homologacao" "$name-producao" >/dev/null 2>&1 || true' EXIT
for mode in homologacao producao; do
  docker run --rm -d --name "$name-$mode" -e LANDPAGE_ENV="$mode" -e LANDPAGE_INDEXABLE=true -e PUBLIC_BASE_DOMAIN=localhost -p 127.0.0.1::3000 "mso-landpage-audit:$cycle" >/dev/null
  port=$(docker port "$name-$mode" 3000/tcp | awk -F: '{print $NF}')
  url="http://localhost:$port"
  for _ in $(seq 1 15); do curl -fsS --max-time 5 -o /dev/null "$url/" 2>/dev/null && break; sleep 1; done
  curl -fsS --max-time 10 -o "$qa/$cycle-$mode.html" "$url/"
  curl -fsS --max-time 10 -o "$qa/$cycle-$mode.robots" "$url/robots.txt"
  curl -fsS --max-time 10 -o "$qa/$cycle-$mode.sitemap" "$url/sitemap.xml"
  test "$(curl -sS --max-time 7 -H 'Host: invalid.example' -o /dev/null -w '%{http_code}' "$url/")" = 404
  code=0
  python3 .agent/landing-sensor.py "$url/" "$cycle-$mode" > "$qa/$cycle-$mode.log" || code=$?
  echo "CHROME_$mode=$code"
  test "$code" -eq 0
  test -s "$qa/$cycle-$mode.json"
done
python3 - "$qa" "$cycle" <<'PY'
from pathlib import Path
import json,re,sys
qa=Path(sys.argv[1]); label=sys.argv[2]
def get(mode,ext): return (qa/f"{label}-{mode}.{ext}").read_text()
h=json.loads(get("homologacao","json")); p=json.loads(get("producao","json"))
assert all(r["hml"]=="Ambiente de homologação — página em teste, não é o site oficial" and r["robots"]=="noindex, nofollow" for r in h["viewports"])
assert all(r["hml"] is None and r["robots"]=="index, follow" for r in p["viewports"])
for mode in ("homologacao","producao"):
    robots=get(mode,"robots")
    assert re.search(r"(?m)^Allow: /\s*$",robots)
    assert not re.search(r"(?m)^Disallow: /\s*$",robots)
    for v in json.loads(get(mode,"json"))["viewports"]:
        assert "Contato pelo WhatsApp" in v["footer"]
        assert v["title"] == v["og"] == "Sistemas sob medida | Meu Sistema Online"
        assert not re.search(r"moreno|pernambuco", get(mode,"html"), re.I)
        assert min(x[1] for x in v["contrast"])>=4.5
        assert v["scrollWidth"]<=v["width"] and v["cta"]["bottom"]<=v["height"]
        if v["width"]<700:
            assert v["touch"]=={"whatsapp":{"host":"wa.me","valid":True,"trusted":True},"navigation":"#servicos"},v["touch"]
            print(mode,v["width"],"MOBILE_TOUCH_EXIT=0")
assert "Sitemap:" not in get("homologacao","robots")
assert "Sitemap:" in get("producao","robots")
assert "<loc>" not in get("homologacao","sitemap")
assert "<loc>https://localhost/</loc>" in get("producao","sitemap")
assert 'rel="canonical"' not in get("homologacao","html")
print("HML_X_PROD_EXIT=0; faixa/social/robots/sitemap/canonical; host desconhecido 404")
for label, report in [("hml",h),("prod",p)]:
    for r in report["viewports"]:
        print(label,r["width"],"hero",r["hero"]["h"],"cta.bottom",r["cta"]["bottom"],"services.y",r["services"]["y"],
              "height",r["height"],"overflow",max(0,r["scrollWidth"]-r["width"]),"menu",[x["h"] for x in r["menu"]],
              "motion",r["motion"]["art"],"errors",len(r["errors"]),"fail",[x[0] for x in r["failed"]],"anchors",all(x[1] for x in r["links"]))
print("TITLE:",h["viewports"][0]["title"],"LOCAL:",h["viewports"][0]["local"])
PY
git diff --check
echo DIFF_CHECK_EXIT=0
