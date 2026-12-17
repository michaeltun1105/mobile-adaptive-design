# UI states: loading · empty · error · offline (design rules)

Design-side summary of Android's UI-layer and offline-first guidance (tags UIL, STP, EVT, OFF, CAQ in `sources.md`) plus the M3 Snackbar, Loading indicator and Text field rules (`m3-components.md`). Code and architecture parts (ViewModel, flows, backoff) are left out: hand them to developers as notes, don't design them.

## 1. Every data-driven screen has a state set
The screen is a picture of its UI state (UIL). For each screen that loads data, draw or at least list:

| State | When | Design |
|---|---|---|
| **Loading** | First load, no data yet | 200 ms–5 s unknown wait → M3 **Loading indicator**; > 5 s or known progress → **progress indicator**; < 200 ms → nothing. Keep the app bar and navigation; don't blank the whole window. Startup > 2 s must show a cue (CAQ App_Startup_Time). |
| **Refreshing** | Data shown, fetching newer | Keep content visible; small indicator (pull-to-refresh or in the app bar), never a full-screen spinner. |
| **Content** | Data loaded | The normal design. |
| **Empty** | Load OK, nothing to show | Plain message saying why it's empty + the next action (Add, Search again, Clear filters). Not an error colour. |
| **Error (blocking)** | Load failed, nothing cached to show | In-screen error state in the content area: short title, one line of what to do, **Retry** button when trying again can help. Navigation stays usable. |
| **Error (non-blocking)** | Action failed or refresh failed but content stays | **Snackbar**, one at a time, max one action (e.g. Retry), above FAB / bottom bars. |
| **Offline** | No connection | See § 3. |

Rule: **no blank and no endless screen**. Every loading state must end in content, empty or error (a timeout is an error with Retry).

## 2. Error messages
- Say what happened and what to do, in the person's words: "Couldn't load your trips. Check your connection and try again." Never raw error codes, exception text, HTTP status, server JSON or HTML.
- Match the place to the error (EVT, UIL "Show errors on the screen"):
  - Brief, recoverable, content still usable → **Snackbar** (auto-dismiss 4–10 s without action; with an action it stays until acted on).
  - Content can't be shown → **in-screen error state** with Retry (persists until resolved).
  - Field input wrong → **text field error**: error text replaces supporting text, error icon, says how to fix; show after leaving the field or on Submit, not while typing.
  - Must-decide or destructive → **dialog**. Don't use a dialog for every error.
- A message is shown until it is dismissed or times out, then gone: don't stack several Snackbars; queue them.
- Permission denied → explain why it's needed and offer a way on (Allow / Open settings / continue without it); the app degrades, it doesn't lock the person out (CAQ Graceful_Degradation).

## 3. Offline (OFF)
- Show **cached data first** when it exists, with a light offline cue (banner or Snackbar "You're offline. Showing saved data."). Don't replace cached content with an error.
- No cached data → in-screen offline state: "No internet connection" + what to do + **Try again**.
- Actions that need the network (payment, remote command, send): disable them or explain on tap with a Snackbar; never let them fail silently.
- Work saved locally and synced later (drafts, to-dos): show a pending/synced indicator if the person needs to know; otherwise no message.
- On reconnect, refresh quietly; don't make the person restart the flow.

## 4. Keep state
State survives rotation, folding, split screen, going to the background and back (CAQ State_Preservation, Orientation_Transitions): forms keep their input, lists keep their scroll position, an open sheet stays open. In adaptive builds, every state above must exist in each breakpoint you design.

## 5. Accessibility of states
- Loading and error states have text a screen reader can announce (not only an icon or animation). Snackbars are announced politely and don't take focus.
- Error colour is never the only signal: add text and an icon. Error text meets 4.5:1.
- Retry and other actions are ≥ 48dp targets.

## Checklist for a review (Android, Figma)
For each core flow: ☐ loading ☐ empty (if a list/search) ☐ blocking error + Retry ☐ non-blocking error Snackbar ☐ offline with and without cache ☐ field errors on forms ☐ no raw codes in any copy ☐ timeout behaviour noted for developers. Report missing states per screen; offer to draw them from M3 kit components (Loading indicator, Snackbar, Button, Text field) — don't invent new components.
