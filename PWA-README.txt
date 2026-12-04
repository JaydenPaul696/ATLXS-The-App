ATLXS PWA package

Files added:
- manifest.json: install metadata and app icon declarations
- sw.js: app-shell caching and offline navigation fallback
- icons/icon-192.png and icons/icon-512.png: generated from the supplied ATLXS image

Deployment:
1. Upload the contents of this folder to the root of your HTTPS site.
2. Keep index.html, manifest.json, sw.js, icons/, and src/ at these paths.
3. Open the site in Chrome on Android, then use the browser menu > Install app (or Add to Home screen).
4. After the first successful visit while online, the local page and listed local assets are cached for offline use.

Note: Font Awesome is loaded from an external CDN in the existing page, so its icons may not appear offline unless the library is also hosted locally.
