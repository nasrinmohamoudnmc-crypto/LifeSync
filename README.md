# LifeSync

LifeSync is an offline-first, installable PWA built with plain HTML, CSS, and JavaScript. It stores routines, tasks, goals, budget entries, mood logs, and preferences in the current browser. No account or server-side database is required.

## Run locally

Service workers and PWA installation require a secure context. Use `localhost` for local testing rather than opening `index.html` as a `file://` URL.

If Python is installed, open PowerShell in this folder and run:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish for free

### GitHub Pages

1. Create a GitHub repository and upload the contents of this folder.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and `/(root)`, then save.
4. Open the published HTTPS URL after the deployment completes.

### Netlify

1. Sign in to Netlify and choose **Add new site → Deploy manually**.
2. Drag this folder into the deploy area, or connect its GitHub repository.
3. Leave the build command empty and set the publish directory to the project root.
4. Open the HTTPS site URL Netlify provides.

Visit the published site once while online so the service worker can cache the app shell. Later visits can load offline.

## Install

- **iPhone/iPad:** Open the HTTPS site in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** Open the site in a supported browser and choose **Install app** or **Add to Home screen** from its menu.
- **Desktop:** Use the install icon in the address bar or the browser menu when available.

## Data and backups

Data stays in the browser storage on that device and does not automatically sync between browsers or devices. In **Settings**, use **Export backup** before clearing browser data or changing devices. Use **Import backup** on the destination device to restore it. Keep exported backup files somewhere private.

## Notes

- The service worker requires HTTPS in production; `localhost` is allowed for development.
- Browser support for installation and offline behavior varies. Keep a current browser for best results.
- Changing the app shell should be accompanied by a service-worker cache version bump in `service-worker.js`.
