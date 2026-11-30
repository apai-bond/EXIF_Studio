# EXIF Studio 1.0

A personal, browser-based metadata editor for JPEG, HEIC/HEIF, PNG and WebP still images. Includes native EXIF editing, standard XMP, selected JPEG IPTC tags, individual-tag transfer, privacy cleanup, batch editing/renaming/sharing, GPS tools, a separate image converter, verification reports, and PWA configuration. Built as an independent project; the original Innei/exif-tools project was a feature reference, not bundled source. There are no external runtime libraries or API keys. Photos are processed locally; the optional map makes network requests for map tiles only.

## Install or update

### Standalone
Open the separately supplied `EXIF_Studio_V1.0_Standalone.html` in a modern browser. No installation required. The app uses a sample illustration until you choose a real image. On iPhone, use the HTTPS-hosted version for file sharing and home-screen installation. Some browser file:// policies restrict maps and sharing.

### GitHub Pages
1. Extract this ZIP into the **root of your existing repository**, replacing the previous app files. Keep `.nojekyll`, `manifest.webmanifest`, `sw.js`, and `icons/` alongside `index.html`. Do not upload private test photos to a public repository.
2. In PowerShell, from the repository folder:

   ```powershell
   git add .
   git commit -m "EXIF Studio V1.0 release"
   git push origin main
   ```

3. Settings > Pages > Build and deployment: Deploy from a branch, `main`, `/ (root)`. Use the actual publishing branch if it differs. Existing GitHub Pages URL stays the same when updating an existing repository.
4. Open the deployed HTTPS URL in Safari. For a PWA, tap Share > Add to Home Screen. Reload once online after deployment. The service worker uses a versioned cache scoped to the app directory; if a previous build remains cached, reopen the app online or reinstall the Home Screen shortcut. PWA offline operation and actual iPhone installation still require device testing.

## Seven pages

| Page | Features |
|---|---|
| Editor | Common EXIF, standard XMP, selected JPEG IPTC, date/time picker, search, supported tag addition and removal, compare, raw JSON, import/export, undo/redo, presets, filename editing, verify output, histogram |
| Transfer | Source and target; select categories and individual populated compatible tags; stage and review before saving |
| Privacy & removal | Selective supported tag removal, and a separate deep metadata cleanup operation |
| Batch | Date/time shift and sync, GPS, author/copyright, presets, cleanup, original/prefix/suffix/sequence/capture-date filenames, duplicate detection, ZIP download, multi-file Share Sheet |
| GPS | Decimal coordinate input, current location with permission, pan/zoom/tap map, manual offline grid, apply to draft |
| Image converter | Separate browser re-encoding to JPEG, PNG or WebP; quality, name, copy supported metadata, optionally GPS; histogram |
| Settings | Automatic system theme / light / dark, default save destination, filename suffix, presets and install guide |

## Format coverage

| Format | Common EXIF read / edit / add / delete | Standard XMP | Selected native IPTC |
|---|---|---|---|
| JPEG/JPG | Yes (MPF and complex JPEG may restrict edits) | Yes, standard uncompressed APP1 | Yes, Photoshop APP13 IIM |
| PNG | Yes | Yes, uncompressed text packet | No |
| WebP | Yes | Yes, standard XMP chunk | No |
| HEIC/HEIF | Yes on supported still-image item layouts | Yes, supported uncompressed RDF MIME item | No |

The native HEIF writer supports inserting an EXIF or XMP item where none exists, updating existing fields, resizing metadata, deleting supported fields, and preserving the compressed image payload. It updates item location, information and description references when needed. Existing fixed-size EXIF values can take the simpler in-place path. Resizing is deliberately restricted to recognized still-image box layouts, internal item references and non-shared metadata extents. Sequences, tracks, protected/shared metadata, unknown relocation-sensitive layouts, multiple ambiguous metadata items and unsupported encodings may be rejected. Apple-specific MakerNotes remain read-only; preservation of Apple HDR/gain-map, depth, Live Photo and Photos-library behavior is **not** guaranteed. Keep originals and test your own iPhone files.

Common EXIF fields include camera, lens, capture timestamps, offsets, GPS, exposure, author/copyright and orientation. ASCII is supported for EXIF text; use standard XMP for Unicode text. IPTC supports selected IIM fields (credit, keywords, caption, headline, byline, copyright and object name). Existing non-UTF-8 IPTC data is edited only with ASCII text. XMP supports selected RDF properties including title, keywords, description, creator, rights, rating, label, credit, basic GPS and dates. Separate multiple keywords/creators with semicolons. Extended, compressed, malformed or unrecognized XMP is not editable. Raw JSON displays parsed fields and status, not a complete dump of every proprietary tag. Some unknown fields are read-only.

## Metadata-only save and verification

1. Open a photo, edit supported fields or stage transfer/removal, then review Compare.
2. Tap Save image and choose filename, Keep original filename if desired, and the destination.
3. Prepare image. The output is generated and parsed again before export. Edited supported values are read back; compressed image payloads and checked structural regions are compared. The report can be exported as JSON; it contains parsed metadata, so treat it as potentially sensitive. Orientation changes can change how the image is displayed without altering the compressed pixel stream. Verification does not prove compatibility with every reader or verify every proprietary feature.
4. Save to Files/Download, or choose Save to Photos / Share. On iPhone, open the native Share Sheet and choose Save Image / Save Images if iOS offers it. The app cannot directly write into Photos or guarantee the filename, format, metadata or actual saved destination after iOS accepts a share. Use Files as fallback. Originals are not overwritten.

## Privacy and deep cleanup

Selective removal clears supported editable EXIF/XMP/IPTC fields, including common GPS fields. Deep cleanup is a separate, destructive-to-metadata operation: it removes known EXIF, XMP and JPEG Photoshop/IPTC packets, JPEG pre-scan comments and PNG text/time chunks. HEIF replaces the primary EXIF/XMP payloads with minimal/empty packets and erases old, non-shared extents. Original orientation and relevant image structures are retained where supported. MakerNotes, embedded thumbnails and Apple pairing metadata may be removed during deep cleanup. Hidden metadata, unknown/proprietary blocks, other item types, embedded imagery, trailing data and auxiliary images can still retain information. This is **not a forensic sanitization or anonymity guarantee**. Undo or Reset deep cleanup before adding individual edits. No photo is modified in place.

## Batch and conversion

Select real images and stage the batch. The frozen plan has validated filenames and draft values. Duplicate names and unsupported writes block export rather than partially generating a batch. The multi-file Share Sheet uses `navigator.canShare` when available; the fallback is a ZIP file. Limits: 150 MB per input, 250 MB combined batch output; a mobile browser may run out of memory earlier.

The Converter is intentionally separate from metadata-only editing. It decodes a single image/frame through the current browser and re-encodes it to JPEG, PNG or WebP (40 megapixel limit). JPEG fills transparent pixels with white. HEIC preview/conversion is only available if the browser can decode that HEIC image (e.g. compatible Safari); the metadata engine itself does not need image decoding. Native HEIC encoding is not included. Conversion may change colors, HDR, alpha, animation, ICC, depth and auxiliary data; only compatible selected metadata is copied. GPS is excluded by default. Histogram is a sampled RGB/luminance preview, not raw camera sensor data.

## Maps and privacy

Online maps are opt-in. The GPS coordinate grid and manual coordinate entry work offline. For online tiles use GitHub Pages or localhost; file:// maps are disabled because valid website referral is required. The displayed map area and IP address are disclosed to the OpenStreetMap tile provider, not photos or EXIF. Search Places opens the OpenStreetMap website in a separate tab (not an automatic geocoder). No tile prefetch or offline tile caching. See https://operations.osmfoundation.org/policies/tiles/ and https://www.openstreetmap.org/copyright. Use a suitable provider for high-traffic deployment. Current location uses browser permission.

## Files

```
index.html               # Complete UI, CSS and JavaScript engine
manifest.webmanifest     # PWA configuration
sw.js                    # Scoped app-shell cache
icons/icon-192.png
icons/icon-512.png
.nojekyll
README.md
CHANGELOG.md
TESTING.md
```

See TESTING.md for what was actually tested and the outstanding real-device checks. V1.0 is the consolidated feature release, not a certification of compatibility with all image variants or iOS releases.

# Changelog

## V1.0
- Native HEIC/HEIF metadata insertion, growth, deletion and supported XMP, with structural checks and independent compressed payload comparisons.
- Standard XMP in supported JPEG/PNG/WebP/HEIF; selected IPTC fields in JPEG.
- Deep cleanup and supported individual-tag transfer.
- Multi-file Share Sheet and ZIP fallback.
- Separate image converter and sampled histogram.
- Output read-back verification and downloadable JSON report.
- Seven-page responsive UI; existing preferences, filename controls, date picker, GPS, undo/redo, themes, batch plans and PWA files retained.
- Important limits: Apple-specific photo features, uncommon HEIF structures, unsupported compressed/extended XMP, browser-native decoding, actual iOS sharing and PWA remain subject to testing.

## V0.3
- GPS map and current location, date/time pickers, UTC offset, synchronized dates.
- Five batch filename modes, collision checks, redo and automatic appearance.

## V0.2.1
- Renamed product to EXIF Studio; retained engine and interface.

## V0.2
- Initial local EXIF read/write engine, original-format output, custom filenames and iOS Share Sheet.

## V0.1
- Interactive UI prototype.