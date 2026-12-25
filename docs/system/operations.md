# Operations · การดูแลระบบ

> How vision.nonarkara.org runs, ships and gets fixed. One Mac, two launchd services, one Cloudflare tunnel, no cloud account beyond DNS.

[← Architecture](architecture.md) · [Handbook](../README.md) · Files: [`ops/`](../../ops/) · [`scripts/`](../../scripts/)

---

## 1. Topology

```mermaid
flowchart LR
  W["workspace<br/>/Volumes/Data/Projects/computer vision<br/>(git, external disk)"]
  R["live folder<br/>named by the running service<br/>(/Volumes/Data)"]
  S["launchd: org.nonarkara.vision<br/>node server/index.js<br/>127.0.0.1:8430"]
  T["launchd: org.nonarkara.vision-tunnel<br/>cloudflared tunnel run vision"]
  FD["FloodDash :8340<br/>(separate project)"]
  CF["Cloudflare edge"]
  U["https://vision.nonarkara.org"]
  W -->|npm run deploy| R --> S
  FD -->|/api/cctv/all every 10 min| S
  S --> T --> CF --> U
```

**Why a separate live folder?** So that editing the workspace never changes the site. launchd — the Mac's built-in service manager, the thing that starts programs at login — runs the site from a deployed copy. That copy has moved more than once, so the deploy script asks the running service where it is. `npm run deploy -- --where` prints the folder and changes nothing.

| Thing | Where |
|---|---|
| App service definition | `~/Library/LaunchAgents/org.nonarkara.vision.plist`; `ops/` holds a reference copy that deploy never installs |
| Tunnel service definition | `ops/org.nonarkara.vision-tunnel.plist` |
| Tunnel routing | `ops/vision-tunnel.yml` (template) → `~/.cloudflared/vision.yml`: `vision.nonarkara.org → http://127.0.0.1:8430` |
| Tunnel credentials | `~/.cloudflared/<tunnel-id>.json` — **never in git** |
| Logs | `~/Library/Logs/org.nonarkara.vision.{out,err}.log` (JSON lines) |
| Catalogue cache | `data/cameras.json` in the live folder (production keeps its own; deploy never overwrites a fresher one) |

The tunnel routes to `127.0.0.1`, **not** `localhost`: cloudflared may resolve `localhost` to IPv6 `[::1]` first while Node binds IPv4 only — a known source of intermittent 502s on this machine's other tunnels.

## 2. Develop

```bash
npm run dev            # http://localhost:8431, reads cameras from FloodDash on :8340
npm test               # unit tests: catalogue + store, relay, http, routes, CV ops,
                       #   learner, sources, demo scenes, layer races, handbook numbers
npm run check          # build-handbook --check + tests + scripts/check-site.mjs + scripts/check-docs.mjs
npm run build:handbook # re-render docs/*.md into public/handbook.html and public/handbook/*.html
```

`build-handbook.mjs` renders the handbook source in `docs/` onto the site: Markdown to static HTML, GitHub-style heading slugs, rewritten links (`docs/0N-*.md` → `/handbook/0N`, `img/*.png` → `/img/handbook/*`, repository paths → GitHub), a prev/index/next bar, and a copy of every figure into `public/img/handbook/`. Its `--check` mode (part of `npm run check`) fails when the committed pages are older than their sources — rerun `npm run build:handbook` after editing anything under `docs/`. `check-docs.mjs` walks the handbook resolving every relative link and every GitHub-style heading anchor (absolute site routes such as `/learn` are left to `check-site`), and rejects `;` inside mermaid `sequenceDiagram` lines (GitHub cannot render those). `check-site.mjs` boots the real request handler on an ephemeral port (no FloodDash needed) and verifies a list of things: every page assembles; every local link and asset resolves; every room is reachable from the home page within two links; every module import points at a real file; every JS file parses. It also checks that nothing the CSP would block (an inline script, a `style=""` attribute) or any unfinished placeholder slipped into a page, and that every model shard listed in a manifest exists. Four more gates guard what people and crawlers actually meet: the prose of every page has exactly as many Thai spans as English ones (SVG diagrams aside), every `data-aria-th` has its `data-aria-en`, every page carries Open Graph and canonical tags, and `robots.txt` plus `sitemap.xml` name exactly the pages the router serves.

Webcam features need a secure context: `localhost` or https.

## 3. Ship

1. Bump `version` in `package.json` — it stamps asset URLs and ETags, and the health check proves which version is live.
2. `npm run deploy`, which ([`scripts/deploy-local.mjs`](../../scripts/deploy-local.mjs)):
   - reads the live folder from the running service, and refuses if the startup file names another folder, the folder is not on the Data drive, or it is a source checkout;
   - runs `npm run check` and stops on any failure;
   - prepares the release in a folder ending `-next`, then swaps it in by renaming, keeping the replaced version in one ending `-prev`;
   - copies only `server/`, `public/` and `package.json`, **excluding** `public/CCTV photos/` (multi-megabyte originals; the site serves web copies from `public/img/ioc/`) and `.DS_Store`;
   - keeps production's catalogue if it has one;
   - restarts the service with `launchctl kickstart -k`, leaving its startup file alone;
   - polls `http://127.0.0.1:8430/api/health` for up to 60 s until it reports the new version and `ok: true`; if it does not, restores the previous version.
3. Verify from outside:

```bash
curl -sS https://vision.nonarkara.org/api/health | python3 -m json.tool
```

## 4. Health

`GET /api/health` — shape of the response; `version` and the counts change on every deploy and refresh:

```json
{
  "ok": true,
  "version": "1.15.2",
  "uptime_s": 18941,
  "catalogue": { "origin": "flooddash", "loadedAt": "2026-10-14T11:46:20.626Z",
                 "upstreamAt": "2026-10-14T11:46:20.492Z",
                 "video": 53, "still": 2676, "view": 219, "off": 476, "total": 3424 },
  "relay": { "cached_frames": 0, "inflight": 0, "waiting": 0, "checked_cameras": 0,
             "last_ok": 0, "last_failed": 0, "resting_hosts": [] },
  "memory_mb": 21
}
```

| Field | Healthy | Worry when |
|---|---|---|
| `catalogue.origin` | `flooddash` | `disk` for more than ~30 min → FloodDash's aggregate is failing |
| `catalogue.upstreamAt` | within the last ~10 min | hours old |
| `catalogue.video` | ~50 (50–60) | 0 → the iTIC hosts are down, or FloodDash's health probe marks everything down |
| `relay.resting_hosts` | `[]` | a host stays listed → that owner's server is failing; nothing to fix on our side |
| `relay.last_failed` vs `last_ok` | mostly ok | mostly failed → check one URL by hand (below) |
| `memory_mb` | 20–80 | climbing steadily → a leak; restart and report |

## 5. Runbook

### The site returns 502 / 530

```bash
launchctl list | grep vision                                   # both services present? PID column non-empty?
curl -sS -m 5 http://127.0.0.1:8430/api/health                 # app answering locally?
tail -20 ~/Library/Logs/org.nonarkara.vision.err.log
tail -20 ~/Library/Logs/org.nonarkara.vision-tunnel.err.log
cloudflared tunnel info vision                                 # connectors registered?
```

App down locally → `launchctl kickstart -k gui/$(id -u)/org.nonarkara.vision`. App fine locally but 530 outside → restart the tunnel service the same way (`org.nonarkara.vision-tunnel`).

### The catalogue is stale (`origin: "disk"`)

```bash
curl -sS -m 70 -o /dev/null -w '%{http_code} %{time_total}s\n' http://127.0.0.1:8340/api/cctv/all
grep 'catalogue refresh failed' ~/Library/Logs/org.nonarkara.vision.err.log | tail -3
```

**Worked incident, 4–5 October 2026.** The log showed `"catalogue refresh failed; keeping last good copy", "error": "The operation was aborted due to timeout"` every 10 minutes for ~13 hours. FloodDash's `/api/cctv` and `/api/health` answered in ~20 ms, but `/api/cctv/all` hung past 70 s — locally and on flood.nonarkara.org. Running the same aggregation in an isolated process finished in **2.7 s with 3,857 cameras**, so the sources were fine and the live process was wedged: its shared in-flight promise had never settled, and every request awaited it. FloodDash 4.150.1 added a hard deadline per source so a stuck source becomes `failed` instead of wedging everyone. Vision served its disk copy the whole time — the degradation worked as designed. *Lesson: cache a promise only together with a deadline.*

### A camera "never answers"

```bash
# what the relay would fetch is server-side; reproduce it by hand from the FloodDash record:
curl -sS -m 10 -o /dev/null -w '%{http_code} %{content_type} %{size_download}\n' "<snapshot_url>"
```

`502` from the owner, a timeout, or HTML instead of an image are the owner's problem; the breaker keeps us polite. The visitor-facing status for that failure is **424** (see the next section). A camera owner who wants it removed: see [/legal#takedown](https://vision.nonarkara.org/legal#takedown).

### Run the census shows 502 / 504

The census asks the browser's own neural network to look at stills from `/api/frame`. The weights are a file on this site, `GET /models/ssdlite_mobilenet_v2/model.json` (200, same origin). A 502 or 504 during "Run the census" is the frame relay, not the model and not CORS. There is no Cloudflare Worker in this repo.

What the origin does: if the camera owner answers with an error, HTML, or a tiny body, or does not answer within 9 seconds, this process returns **424** JSON (`{"error":"…"}`) and the site's `content-security-policy`. Pak Kret (`www.thaiclouderp.com`, ids such as `pakkret:CAMPK001`) often does not answer in 9 seconds. Some `cctv.maholan.net` stills fail in about a second. After 8 failures on one host the breaker returns **503** JSON (`upstream <host> is resting`) for 3 minutes, and 503 already passes through Cloudflare.

Cloudflare replaces an origin **502** or **504** with its own branded page and removes the CSP. That is the page a visitor saw while this process still emitted 502/504. Confirmed 12 October 2026: a local hanging upstream produced `504` JSON plus CSP in 9.0 s; the public URL for the same kind of failure was a branded 504 in ~9.8 s with no CSP. 404 and 503 from the same handler were unchanged on the public URL.

After this version is deployed, both of these must be **424** JSON **with** `content-security-policy`, within about 15 seconds:

```bash
curl -sS -D - -m 15 -o /tmp/frame.bin -A 'Mozilla/5.0' \
  'http://127.0.0.1:8430/api/frame?id=pakkret:CAMPK001'
curl -sS -D - -m 15 -o /tmp/frame-public.bin -A 'Mozilla/5.0' \
  'https://vision.nonarkara.org/api/frame?id=pakkret:CAMPK001'
```

Use a browser user agent. A bare client is often `403` error 1010 from Cloudflare's bot check, which is a different failure.

Read the pair this way:

| Local `127.0.0.1:8430` | Public `vision.nonarkara.org` | What to do |
|---|---|---|
| 424 JSON, CSP present | 424 JSON, CSP present | Nothing. The census can say Try again. A camera that still does not answer is the owner's host. |
| 424 JSON, CSP present | branded 502/504, no CSP | The tunnel rewrote the status. `launchctl kickstart -k gui/$(id -u)/org.nonarkara.vision-tunnel`. Confirm `~/.cloudflared/vision.yml` points at `http://127.0.0.1:8430`, not `localhost`. |
| connection refused | anything | The app is down. Kickstart `org.nonarkara.vision` (see above). |

Do not put a Worker in front of `/api/frame`. Do not move the model to another host. The census button then reads Try again and skips cameras that just failed in this tab.

### A deploy is "not showing"

JS and CSS revalidate on every load (`no-cache` + ETag), so a normal reload shows the new version. Check what is being served:

```bash
curl -sS https://vision.nonarkara.org/ | grep -oE 'v=[0-9.]+' | sort -u
curl -sS https://vision.nonarkara.org/api/health | grep -o '"version":"[^"]*"'
```

Models, fonts and vendor files are cached for a year **by design** — ship a changed model under a new folder name, never over the old one.

### The external disk was unplugged

Production is unaffected (runtime is on the internal disk). Only `npm run deploy` and development need the workspace.

---

### สรุปภาษาไทย

ระบบทำงานบน Mac เครื่องเดียว มีบริการ launchd สองตัว: แอป (`org.nonarkara.vision` ที่พอร์ต 8430) และอุโมงค์ Cloudflare (`org.nonarkara.vision-tunnel`) โค้ดทำงานจากโฟลเดอร์สำเนาบน `/Volumes/Data` สคริปต์ปล่อยเวอร์ชันถามที่อยู่จากบริการที่กำลังทำงาน ดูได้ด้วย `npm run deploy -- --where`

ปล่อยเวอร์ชันใหม่: เพิ่มเลขเวอร์ชันใน `package.json` แล้วรัน `npm run deploy` สคริปต์จะตรวจทั้งเว็บ คัดลอกไฟล์ รีสตาร์ตเฉพาะแอป และรอจนเวอร์ชันใหม่รายงานว่าพร้อม จากนั้นตรวจ `/api/health` จากภายนอก

เหตุการณ์จริง 4–5 ต.ค. 2569: FloodDash ค้างนานราว 13 ชั่วโมง รายชื่อกล้องจึงไม่อัปเดต แต่เว็บไซต์ยังให้บริการด้วยรายชื่อล่าสุดจากดิสก์ได้ตามที่ออกแบบไว้ บทเรียน: การแคช promise ต้องมีกำหนดเวลาเสมอ

ถ้าหน้านับกล้องขึ้น 502/504: โมเดลไม่ได้พัง เจ้าของกล้องไม่ส่งภาพหรืออุโมงค์เขียนสถานะทับ หลังปล่อยเวอร์ชันนี้ ทั้ง `127.0.0.1:8430` และโดเมนสาธารณะต้องตอบ 424 พร้อม `content-security-policy` ถ้าในเครื่องเป็น 424 แต่ข้างนอกยังเป็นหน้า Cloudflare ให้รีสตาร์ตอุโมงค์และตรวจว่า ingress ชี้ `http://127.0.0.1:8430`

### Catalogue age and retained-log analysis (1.27.4)

`/api/health` keeps `ok` as readiness (a nonempty usable catalogue) and separately reports `catalogue.freshness`: `fresh`, `stale`, or `unknown`, plus `age_s`. Age follows the older of `loadedAt` and `upstreamAt`; either missing, invalid or future date means unknown. Over 30 minutes means stale. A successful local read of an old upstream snapshot therefore cannot certify freshness. `/api/cameras` includes the same freshness object; it is a fetch-time snapshot, while the map's visible age advances in the browser. Neither timestamp is the camera image's capture time.

Reproduce the retained-event analysis without reading or saving camera imagery:

```sh
python3 scripts/analyze-catalogue-logs.py "$HOME/Library/Logs" /Volumes/Data/agent-scratch/vision-analysis/catalogue.json
```

The denominator is logged refresh attempts, not wall-clock uptime. Missing events, restarts and development iterations limit comparison. Raw images, long-term detection results and learner outcomes are not collected by this server; do not infer them from catalogue counts.
