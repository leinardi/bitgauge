# Design System Upstream Notes

The design snapshot is never edited in this repository ([docs/README.md](../README.md#design-export)).
When the design is the side to change, or when the Vue app needs a value the app kit draws only as a
literal with no token (the `design-system-guard` skill), the change is written down here as a note.
Notes are worked off by editing the artifacts, in batches each approved before it is published (the
`design-sync` skill); once a sync has brought the change, its note is removed.

Each note names where it comes from, the kit file and the element, what the design shows, and what it
should show, with the reason; behavior comes from
[`docs/features/ui/`](../features/ui/README.md), visuals from the export's own tokens.

## Notes

### Error state: the line of an unsaved failed test

From the parity run on the artifact prototype (`test/error`). Kit file `prototype/TestScreen.dc.html`,
the result bar's `bar.title`.

The kit titles it "Partial results are not saved" in every case. For a result whose status is `error`
it should read "Results of a failed test are not saved"
([ui/screens.md](../features/ui/screens.md), Keep in history). The Vue app already does this.

### Insufficient data: the notice's body

From the parity run on the artifact prototype (`test/insufficient`). Kit file
`prototype/TestScreen.dc.html`, the `insufficient` state's "Download: insufficient data" notice.

The kit's body says "… used. Upload continues; Extended allows up to 40 s per direction." The
body is fixed once shown, whatever phase runs next, so it should not name the upload: "… used.
Extended allows up to 40 s per direction." ([ui/screens.md](../features/ui/screens.md#7-notices),
Duration). The Vue app already does this.

### WebSocket unavailable: the notice's body

From the parity run on the artifact prototype (`test/ws-fallback`). Kit file
`prototype/TestScreen.dc.html`, both "WebSocket unavailable — HTTP latency fallback" notices.

The kit blames the reverse proxy alone. The body should say that the server or a reverse proxy did not
accept a WebSocket and that other tabs on this address may be using the server's 4, so latency is
measured with HTTP requests ([ui/screens.md](../features/ui/screens.md#7-notices), Connectivity). The
Vue app already does this.

### A slow result: its low-confidence qualifier beside the numbers

From the parity run on the artifact prototype (`test/slowdone`). Kit file
`prototype/TestScreen.dc.html`, the `slowdone` state's phase list and gauge.

The upload's number reads without its qualifier in the phase list ("Upload done · 210 kbit/s") and on
the gauge, although its tile says "low confidence · insufficient samples". No number is shown without
its qualifiers, so both should carry "low confidence: insufficient samples". The Vue app already does
this.

### Result detail: an empty Notices group

From the parity run on the artifact prototype (`result`). Kit file `prototype/ResultDetail.dc.html`,
the Confidence and notices card (`confGroups`).

The kit draws the "Notices" heading and an empty list when a result has no notice. The group should
be left out, as the Vue app does.

### History trend: "1 results"

From the parity run on the artifact prototype (`history/single`). Kit file
`prototype/History.dc.html`, the trend images' accessible name (`mkTrend`).

The kit names a trend of one result "Download trend, 1 results, …". It should read "1 result". The Vue
app already does this.

### Settings: the help line under the server's own preset

From the parity run on the artifact prototype (`settings/advanced`). Kit file
`prototype/Settings.dc.html`, the Ping count help (`pingsHelp`).

The kit always says "Preset default: 20." While the chosen preset is the server's default one, the
value is the server's, and the help should say "Server default: 20.", as the Vue app does: a setting
counts as changed against the server default ([ui/screens.md](../features/ui/screens.md), Settings).
