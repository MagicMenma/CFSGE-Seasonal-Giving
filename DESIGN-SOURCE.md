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


## Selected screen update — 2026-11-28

Updated A1–A3 onboarding and implemented B–E seasonal lists plus F project detail from the selected high-fi prototype 2 frames.

- Winter: 1638:11008
- Spring: 1638:11530
- Summer: 1638:11020
- Fall: 1638:11028
- Project detail: 1732:11365
- New coin artwork: 1732:11254 (graphic artwork only, without UI text or buttons)

Season cards and detail content are semantic HTML. Photos are local Figma assets resized for web delivery. The selected winter detail is complete; cards for other projects show their own preview dialogs instead of inventing unavailable project detail content.

## G–K selected donation screens — 2026-11-28

G: 1638:12156; H: 1638:11068; I: 1638:11087; J: 1638:11094; K: 1638:11456.

G and H are represented by one interactive amount form. I is a cancellable timed transition. J is visibly marked as a prototype with read-only example information and disabled card fields; no real payment integration or personal data submission occurs. K uses the exported envelope (1638:11457) and project badge (1638:11460) as discrete graphic assets, with HTML text and interactive controls. Export effect padding was removed from those two assets to match their original layout dimensions.

## L–M gift and guide pages

L1 1732:11367; L2 1732:11368; L3 1732:11369; M1 1732:11372; M2 1763:7479; M3 1763:7480.

L1–L3 are states of the same interactive coin size form. Each help icon opens M1 and preserves the source selection for returning. M1–M3 share a three-step guide with pagination and touch swipes. NFC and shopping cart pictures are discrete local Figma assets. Delivery and pickup submission remain outside this update.


## N–P fulfillment screens

N1 1732:11370; N2 1638:11550; O 1638:11338; P 1638:11359. Back buttons use Y=20. Pickup and mail share the delivery form. Confirmation content is explicitly a preview; no request/email/tracking service is connected.
