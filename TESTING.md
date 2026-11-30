# EXIF Studio V1.0 test record

## File-level tests

Generated test fixtures (no personal images): JPEG, PNG, WebP with basic EXIF; libheif uncompressed HEIF with and without EXIF; HEVC-compressed HEIC assembled from a generated H.265 sample and standard HEIF item/property boxes. All fixture families passed the following checks:
- Add GPS/date/author and standard XMP title/keywords/rating, grow camera Make value, delete selected tags, and deep cleanup. JPEG IPTC credit was exercised.
- Re-parse output, compare expected supported edited tag values, verify compressed/structural image regions.
- Independent Pillow JPEG/PNG/WebP decoding and libheif HEIF/HEIC decoding. Decoded pixels were identical to originals for edited, deleted and scrubbed metadata outputs.
- libheif recognized added EXIF and XMP metadata items in generated HEIC and HEIF. The synthetic compressed HEIC is not a photo taken by an iPhone.

## Chromium UI tests (injected local HTML)

Regression: system theme/light/dark, date picker leap day and seconds, timestamp sync, time zone validation, undo/redo, GPS validation/apply/grid/zoom, mocked map tiles (no live map access), JPEG download and GPS metadata, two-format batch ZIP, all five rename modes, duplicate detection, 390px responsive editor and GPS, no uncaught JS errors.

New: individual tag transfer with one field deselected; report read-back and downloadable JSON; real PNG download; deep cleanup with undo/redo and real JPEG output; XMP/IPTC editing; actual PNG -> JPEG conversion with copied author and excluded GPS; histogram; native HEIC EXIF insertion from a previously untagged file; mocked multi-file Share Sheet with renamed JPEG/PNG/HEIC; real ZIP fallback; seven-tab mobile layout and converter without document overflow; no uncaught JS errors. Desktop and mobile screenshots were reviewed.

## Pending / environment blockers

- Actual iPhone HEIC files, including HDR, portrait, Live Photo, unusual MakerNotes and multi-image layouts. Compressed synthetic HEIC passed; it is not a substitute for Apple-device testing.
- Actual iOS Share Sheet / Save to Photos, retained filename/metadata, multi-image sharing and native Safari decode/convert.
- Direct local-file and HTTP navigation in the browser test environment was blocked by administrator policy (`ERR_BLOCKED_BY_ADMINISTRATOR`). Service-worker installation and offline reload could not be verified. The GitHub package includes scoped, versioned service-worker configuration and icons; test the actual deployed URL.
- Live map tiles and real device GPS permission were not tested; simulated tiles passed. 
- Full privacy sanitization, arbitrary custom tags, every XMP/IPTC encoding and all proprietary metadata are not guaranteed. Unsupported known structures are blocked rather than intentionally recompressing a file.

## Suggested iPhone acceptance checklist

1. Choose a real HEIC from Photos and record its original dimensions, metadata and format.
2. Add a missing EXIF field, edit a longer camera string, change date/GPS, delete a tag; prepare and inspect the verification report. Save a new copy (do not delete the original).
3. Reopen the exported HEIC in EXIF Studio and another metadata reader. Compare preview, dimensions and requested changes. Repeat with an HDR/Portrait/Live Photo source where relevant.
4. Try Save to Photos and verify the destination, retained filename and tags in Photos; use Files if the Share Sheet does not offer Save Image. Test multiple photos with batch share and ZIP.
5. Test converted JPEG (explicitly re-encoded), both appearances and offline reopening after online PWA installation.
