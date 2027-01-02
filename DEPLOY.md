# Halul Boats prototype — deployment runbook

Static site. **No build step, no runtime dependencies, no database.** The repository
contents *are* the deployed artefact: copy the files to the web root and they serve.

- **Repository:** `https://github.com/Sourcecodeqatar/halulboats` (branch `main`)
- **Target:** `https://sourcecode.qa/prototype/halulboats/`
- **Host:** DigitalOcean droplet already serving `sourcecode.qa`
- **Transport:** GitHub Actions → `rsync` over SSH (`.github/workflows/deploy.yml`)

---

## 1. What gets served

```
/prototype/halulboats/
├── index.html              ← landing page: choose Layout A or Layout B
├── single-page.html        ← the earlier single-page concept (reference)
├── gallery.html            ← gallery for the single-page concept
├── layout-a/               ← Layout A — 16 pages
│   ├── index.html  fleet.html  build.html  craft.html  process.html
│   ├── service.html  about.html  gallery.html  contact.html  downloads.html
│   └── halul-33.html  halul-36.html  halul-38.html  halul-40.html
│       halul-44.html  halul-52.html
├── layout-b/               ← Layout B — 16 pages, same file names
├── css/   site.css  v2.css  b.css  a.css
├── js/    site.js  gallery.js  b.js  cfg.js  jrn.js
├── img/   logos, model photography, gallery images
├── media/ hero.mp4, posters, laminate build clip
└── files/ Halul-Boats-Company-Profile-2026.pdf
        Halul-Boats-Brochure-2026.pdf
```

Layout A and Layout B reference shared assets with `../css/`, `../img/`, `../media/`
and `../files/`. **Keep the folder structure intact** — flattening it will break both.

Total payload: **~19 MB**, of which `media/hero.mp4` is 6.3 MB.

---

## 2. One-time server setup

### 2.1 Deploy key

Generate on a trusted machine (not in chat, not in CI logs):

```bash
ssh-keygen -t ed25519 -C "halulboats-deploy" -f ~/.ssh/halulboats_deploy
```

- Put the **public** half (`halulboats_deploy.pub`) in `~/.ssh/authorized_keys`
  for the deploy user on the droplet.
- Store the **private** half in 1Password.
- Paste the **private** half into GitHub → repo → Settings → Secrets and variables →
  Actions → `DO_SSH_KEY`.

### 2.2 Repository secrets

| Secret | Example | Notes |
|---|---|---|
| `DO_HOST` | `164.xx.xx.xx` | droplet IP or hostname |
| `DO_USER` | `deploy` | SSH user; needs write on `DO_PATH` |
| `DO_SSH_KEY` | `-----BEGIN OPENSSH…` | the full private key, including both delimiter lines |
| `DO_PATH` | `/var/www/sourcecode.qa/prototype/halulboats` | absolute path, no trailing slash |
| `DO_PORT` | `22` | optional, defaults to 22 |
| `DO_URL` | `https://sourcecode.qa/prototype/halulboats/` | optional; post-deploy 200 check |

### 2.3 Web server

**nginx** — paste `deploy/nginx-prototype.conf` into the existing
`server { … }` block for `sourcecode.qa`, **above** any catch-all `location /`
or PHP front controller, then:

```bash
nginx -t && systemctl reload nginx
```

**Apache** — use `deploy/apache-prototype.conf`, or drop the supplied
`.htaccess` rules into the deploy directory if `AllowOverride` is on.

Both configs set `X-Robots-Tag: noindex, nofollow` across the prototype, enable
byte-range requests so the hero video can be scrubbed, and force
`Content-Disposition: attachment` on the two PDFs.

---

## 3. Deploying

**Automatic.** Any push to `main` triggers the workflow.

**Manual.** GitHub → Actions → *Deploy to sourcecode.qa* → *Run workflow*.

The workflow: checks out the repo → writes the deploy key → `rsync -avz --delete`
(excluding `.git/`, `.github/`, `deploy/`, `*.md`) → sets `www-data` ownership with
755/644 → curls `DO_URL` and fails the run on anything other than 200 → deletes the key.

`--delete` means the remote directory is made to match the repo exactly. Anything
placed on the server by hand inside `DO_PATH` will be removed.

---

## 4. Verify after deploying

```
/prototype/halulboats/                      → landing page, two cards
/prototype/halulboats/layout-a/             → Layout A, light
/prototype/halulboats/layout-b/             → Layout B, dark
/prototype/halulboats/layout-a/build.html   → configurator; boat must redraw
/prototype/halulboats/layout-b/process.html → spine fills while scrolling
/prototype/halulboats/layout-a/downloads.html → gate, then the PDF downloads
/prototype/halulboats/single-page.html      → earlier concept
```

Checklist:

- [ ] Hero video plays and can be scrubbed (byte-range working)
- [ ] Theme toggle persists across a reload
- [ ] Configurator: change length, finish, topside, engines — drawing changes each time
- [ ] Deck view toggle works
- [ ] Both PDFs download rather than opening inline
- [ ] `curl -I` on any page shows `X-Robots-Tag: noindex, nofollow`
- [ ] No 404s in the browser console on any page

---

## 5. Rolling back

```bash
git revert <sha> && git push          # redeploys the previous state
```

Or from the Actions tab, re-run the last known-good workflow run.

---

## 6. Known gaps before any public launch

These are deliberate for a client preview and **must** be closed before the site
is public:

1. **Forms post nowhere.** The enquiry form, the configurator brief and the download
   gate all validate client-side and show a success state, but `GATE_ENDPOINT` is an
   empty string and no submission is transmitted or stored. Every name and email
   collected is discarded. Wire these to a form service or an endpoint on the
   Source Code server before launch.
2. **`noindex` is set everywhere**, in both the server config and a meta tag on every
   page. Remove both when the site goes live, or it will never be indexed.
3. **Arabic is not present.** The bilingual scope in the proposal assumes the client
   supplies and verifies the Arabic copy.
4. **`halulboats@gmail.com`** is used as the contact address throughout. A domain
   mailbox would be better before launch.
5. **The logo is raster.** A vector master is needed for print and for crisp rendering
   at large sizes.
