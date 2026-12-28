# Halul Boats — website

Static site. Hand-authored HTML, CSS and JavaScript. No framework, no build
step, no database, no server-side runtime. The repository contents *are* the
deployed artefact.

Currently served at **https://sourcecode.qa/prototype/halulboats/** as a client
preview.

```
index.html        home page
gallery.html      photo & video gallery
css/site.css      all styling, light + dark themes
js/site.js        home page behaviour
js/gallery.js     gallery page behaviour
img/              photography, model cards, logo (light + dark + mark)
media/            hero video + poster, laminate build video + GIF
files/            company profile and brochure PDFs (download gate)
deploy/           nginx and Apache config snippets
```

---

## Deployment

Push to `main` → GitHub Actions rsyncs the site to the droplet.
`.github/workflows/deploy.yml` does the work. You can also trigger it by hand
from the **Actions** tab (*Deploy to sourcecode.qa* → *Run workflow*).

### One-time setup

**1. Generate a deploy key** — on your Mac. Keep it separate from your personal
SSH key so it can be revoked without affecting anything else.

```bash
ssh-keygen -t ed25519 -C "github-actions-halulboats" -f ~/.ssh/halulboats_deploy -N ""
```

Store both halves in 1Password. Then put the **public** half on the droplet:

```bash
ssh-copy-id -i ~/.ssh/halulboats_deploy.pub root@YOUR.DROPLET.IP
# or, manually:
cat ~/.ssh/halulboats_deploy.pub | ssh root@YOUR.DROPLET.IP "cat >> ~/.ssh/authorized_keys"
```

Confirm it works before going further:

```bash
ssh -i ~/.ssh/halulboats_deploy root@YOUR.DROPLET.IP "echo connected"
```

**2. Add the repository secrets** — GitHub → this repo → *Settings* →
*Secrets and variables* → *Actions* → *New repository secret*.

| Secret | Value | Example |
|---|---|---|
| `DO_HOST` | Droplet IP or hostname | `164.90.xxx.xxx` |
| `DO_USER` | SSH user | `root` |
| `DO_SSH_KEY` | **Private** key, whole file including the BEGIN/END lines | contents of `~/.ssh/halulboats_deploy` |
| `DO_PATH` | Target directory on the droplet | `/var/www/sourcecode.qa/html/prototype/halulboats` |
| `DO_PORT` | SSH port — omit if 22 | `22` |
| `DO_URL` | URL to check after deploy — optional | `https://sourcecode.qa/prototype/halulboats/` |

Paste the private key with:

```bash
pbcopy < ~/.ssh/halulboats_deploy
```

**3. Web server config** — once only. Paste `deploy/nginx-prototype.conf`
into the `server { }` block for sourcecode.qa, **above** any catch-all
`location /`, then `sudo nginx -t && sudo systemctl reload nginx`.
Apache equivalent is in `deploy/apache-prototype.conf`.

**4. Push.**

```bash
git push origin main
```

Watch it run under the **Actions** tab.

---

## Before this goes to the client

- **The download gate records nothing.** `GATE_ENDPOINT` in `js/site.js` is an
  empty string. The PDFs download, but no name or email is captured. Point it
  at a Formspree/Basin form, a Zapier catch hook or your own handler. Each
  submission posts `{ name, email, co, tel, interest, doc, at }`.
- **The enquiry forms post nowhere** — they validate and confirm only.
  Search `#enqForm` and `#modalForm`.
- **`halulboats@gmail.com`** is still the contact address throughout.

## When it moves to Halul's own domain

Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`
and `gallery.html` — it is there only because the site currently sits under
Source Code's domain and must not be indexed there. Then change `DO_PATH`
to the new webroot and add a server block for the new domain.

## Assets of note

`media/hero.mp4` is 6.3 MB and `files/` holds two PDFs totalling ~6 MB.
They are committed deliberately — the site is a deliverable, not an app, and
keeping the media in the repo means a checkout is a complete, deployable copy.
