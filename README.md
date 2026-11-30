# EXIF Studio - V0.2.1 branding update

A personal, browser-based image metadata editor. V0.2.1 changes the application name to EXIF Studio and updates the PWA cache. It retains the V0.2 first draft's experimental local EXIF engine, image output and iOS share workflow without changes to their functionality. No account, server, build tool, external library, API key or image upload is needed. This project is independent of Innei/exif-tools; its interface and feature ideas were used as a reference, not its source code.

## Run the standalone version

Open the separately supplied `EXIF_Studio_V0.2.1_Standalone.html` in a current desktop browser. The standalone file contains the complete app. If your browser restricts local files, serve the file with a local static server. For the iPhone share flow, use the HTTPS-hosted GitHub Pages version, not an HTML document preview in the Files app.

## Publish the GitHub Pages version

1. For a new deployment, create an empty public repository named `EXIF_Studio` under your personal GitHub account and clone it locally. If you already deployed V0.2, use your existing repository; no repository rename is required. Replace the previous app files with this release. Your existing Pages URL remains valid if the repository name is unchanged.
2. Extract the GitHub ZIP and copy the contents into the repository root. Keep `.nojekyll`, `manifest.webmanifest`, `sw.js` and `icons/` with `index.html`.
3. Open PowerShell in the repo folder:

   ```powershell
   git add .
   git commit -m "EXIF Studio V0.2.1 branding update"
   git push origin main
   ```

   If your branch is not called `main`, use its actual name. Do not add private photos to a public repository.
4. In GitHub, open Settings > Pages > Build and deployment. Select Deploy from a branch, `main`, `/ (root)`, and Save.
5. Open `https://YOUR_USERNAME.github.io/EXIF_Studio/` after deployment succeeds (use your actual existing repository name if different). Reload the website after deployment. If the installed iPhone shortcut still shows the old title, remove only that Home Screen shortcut and add it again from Safari. On iPhone Safari, choose Share > Add to Home Screen if desired. The manifest, icons and scoped offline service worker are included; actual deployment and offline PWA behavior are not yet tested on a live host. On future updates, increment the cache version in `sw.js`.

## Use the editor

- Choose a real photo. The initial illustration is a sample, not an exportable file.
- Edit supported metadata values in the Editor. Compare staged changes before saving. The original file is never overwritten.
- Transfer: choose source and target, select categories, stage transfer, review the target and save.
- Removal: clear selected supported EXIF fields, then save a copy. This is NOT a complete privacy scrubber. Other data, including embedded thumbnails, unknown EXIF fields, XMP, IPTC and proprietary metadata, can retain sensitive information; do not rely on it for anonymization.
- Batch: select real images, stage an operation, then download ZIP. A batch uses the staged snapshots. Unsupported files/edits or duplicate output names block the entire ZIP. File size limit is 150 MB each; batch output limit is 250 MB. Large images may exhaust mobile browser memory before these limits.
- Settings: default save destination, filename suffix, appearance and presets. Presets can include GPS and other personal data; stored locally when available.

## Save to Photos or Files

1. Tap Save image. Set the output filename (the original-format extension is maintained). Select Save to Photos, Save to Files / Download, or Share image.
2. Tap Prepare image. The app generates and re-parses the output locally before presenting it for download or share.
3. For Photos, tap Open Share Sheet and select Save Image / Save to Photos if offered by iOS. `navigator.canShare` checks file sharing availability. If HEIC or another file type cannot be shared, use Files / Download.
4. The Share Sheet cannot guarantee that an image was saved to Photos or that the asset filename is retained. iOS may transform the received file or metadata. Actual iPhone testing is required. Photos permission cannot be bypassed by a PWA. A standard download uses the requested filename; browsers may append a duplicate-name suffix.

## Format support and limitations

| Format | Read common EXIF | Edit existing fields | Add/remove supported fields |
|---|---|---|---|
| JPEG/JPG | Yes | Yes | Yes, except complex multi-picture JPEG constraints |
| PNG | Yes | Yes | Yes |
| WebP | Yes | Yes | Yes |
| HEIC/HEIF | Supported common single EXIF item | Experimental, existing fields only; encoded size must fit | No |

The draft parses classic TIFF EXIF directories. Read-only unknown tags may appear in Advanced and Raw JSON. Common supported fields include camera make/model, date/times, GPS, exposure, artist, copyright and description. Some numeric fields use EXIF numeric codes, and new ASCII text is supported (not arbitrary Unicode). XMP/IPTC/ICC/Apple-specific metadata decoding and writing are incomplete; no arbitrary custom tag writing. Structural JPEG/PNG/WebP edits reuse original offsets and append directory data; unsupported structures are rejected where detected. The format's existing compressed image data is not re-encoded. Changing orientation metadata can change displayed rotation. Unknown/proprietary metadata preservation is not guaranteed, especially in complex files. Use copies and keep backups. HEIF edits are restricted to contiguous, non-shared EXIF item storage; no resizing or insertion of new EXIF data. Actual Apple HEIC, HDR, portrait depth, Live Photo pairing and Photos sharing have not been validated. A separate image conversion engine is not included; HEIF preview depends on browser decoding.

## Validation performed on the V0.2 engine and interface (unchanged in V0.2.1)

- Node.js engine checks on generated JPEG, PNG and WebP images with and without EXIF: add/edit date, artist, ISO, GPS, copyright, remove GPS; independent Pillow reading and decoded pixel equality confirmed.
- Generated uncompressed HEIF container via libheif (not Apple HEVC HEIC): fixed-length date, GPS and shorter camera name; identical bytes outside EXIF item and identical decoded pixels; unsupported add/delete/longer edits rejected.
- Chromium DOM tests in desktop and mobile viewports using injected local HTML: real JPEG import, edit, custom filename download, GPS removal, two-file batch ZIP, and a mocked Web Share API call. Native iOS Share Sheet was not tested. Direct file/HTTP navigation was blocked by the test environment browser policy, so local-file opening and service-worker installation/offline reload were not independently tested.
- ZIP archive CRC/contents checked. Test data was generated; no personal photos are bundled.
- V0.2.1: brand strings, app version, manifest, cache version, ZIP integrity and JavaScript syntax checked. Metadata engine was not modified; native iOS and live PWA testing remain pending.

## Source layout

```
index.html               # Complete UI + local EXIF engine
manifest.webmanifest    # Installable web app metadata
sw.js                   # Scoped app-shell cache
icons/icon-192.png
icons/icon-512.png
.nojekyll
README.md
```

V0.2.1 is an experimental first draft, not a production-grade metadata editor. Inspect saved images with another metadata reader before relying on them.
