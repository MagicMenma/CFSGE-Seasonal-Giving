# Design source and implementation scope

Figma file: UX-695-Team7 (`kh7wuRDQzlZO3LQRnRXrSz`)

Section: high-fi prototype 2 (`1638:10990`)

| Web route | Figma frame |
|---|---|
| `#home` | `1716:11180` CFSGE Homepage / Seasonal Giving integrated |
| `#connect` | `1717:11243` CFSGE Connect Page |
| `#welcome` | `1638:12198` 0 · Seasonal Giving welcome |
| `#stories` | `1642:12109` 0b · Intro · Stories |
| `#coin` | `1642:12123` 0c · Intro · Story coin |

The homepage's original CFSGE content was supplied as a screenshot. Navigation, content text, buttons, promotional layouts and footer have been rebuilt as HTML; discrete logo, campaign banner and needs-list images were extracted from that supplied source. The site does not use whole-page screenshots as rendered interfaces.

The welcome photo, winter coin, foundation coin, Seasonal Giving keychain and story photo were exported from their source nodes in Figma. Story text is HTML, not a flattened story card image.

The original typography is preserved: Lato/Merriweather for CFSGE website pages, Inter/Plus Jakarta Sans for onboarding. Font binaries and their SIL Open Font License files are stored in `assets`.

The three mobile onboarding frames preserve their original 390 × 844 composition at that size. Wider screens show the mobile experience in a centered preview; narrower screens adapt their text and widths without horizontal scrolling. Short displays may scroll vertically to keep text and actions readable.

The QR area is intentionally blank, matching the requested first-stage design. No payment, email, NFC write, voice playback or account integrations are included.
