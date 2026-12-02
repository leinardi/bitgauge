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

### End of a run: the polite live region's last message

From the parity run on the artifact prototype (`test/complete`, `test/slowdone`, `test/error` and
the `test/cancelled*` and `test/cont-*` states). Kit file `prototype/TestScreen.dc.html`, the
live region's phase message (`ph`).

When a run ends, the kit's live region still holds the last direction's headline ("Upload result:
438 megabits per second", "Download finished without a number"). The last direction to finish has
no announcement of its own: the region is emptied when the run ends, however it ends, and the
result summary ("Test complete. Download … Upload …", "Partial result: the test was stopped early.
…", "Test failed. …") is the run's last message
([ui/i18n-a11y.md](../features/ui/i18n-a11y.md#21-live-region-for-the-gauge)). The Vue app already
does this.

### Result detail: Keep in history for an unsaved result

From the parity run on the artifact prototype (`result/not-saved-partial`,
`result/ll-no-probe-path`, `result/ll-no-steady-window`). Kit file
`prototype/ResultDetail.dc.html`, the not-saved notice.

For a partial or error result that is not saved, the kit offers only Download JSON ("… Download JSON
to keep it."). The Result detail of an unsaved result offers the same Keep in history, with its
undo, as the Test screen, so viewing the details does not discard it
([ui/flows.md](../features/ui/flows.md#4-cancel-mid-test), step 5). The Vue app already does this.

### Continuous done: the plateau reason beside the stream count

From the parity run on the artifact prototype (`test/cont-done`). Kit file
`prototype/TestScreen.dc.html`, the connection info's stream count (`plateauD`).

After a Continuous run with an automatic stream count, the kit shows "Streams 6 auto" without its
plateau reason. Once a run has ended, the stream count carries its plateau reason afterwards
("6 auto · plateau: cap"), as after a standard run
([ui/screens.md](../features/ui/screens.md), Connection info). The Vue app already does this.
