# Body & Kitchen: changelog

Newest first. Each version = one upload of `index.html` + `sw.js` to GitHub.

## 0.93i beta · 2026-12-26 · "Me" tab, step 1: Overview · Exercises · Measurements

- **Me page, step 1** (spec `claude/bk-me-page-spec.md` § 1, § 4, § 8): the "Progress" tab is now **"Me" / "Moi"**, with a switch **Overview · Exercises · Measurements** at the top. The Calendar / Stats switch and the Overview / Nutrition / Training / Body chips are gone.
- **Measurements** (in the spec's order): My body & profile card; **Weight** = current weight + goal ("X kg to go" or Set goal) + ＋; weigh-ins of the last 30 days as 3 × 10 dots with "n/7 this week ›" (opens the weight list); weight chart with 1M / 3M / 6M / Year / All and the change over the period; changes over 3 / 7 / 14 / 30 / 90 days / all time (mini line, kg, ↓ Lost / ↑ Gained / → Stable); **Weekly check-in in numbers only** (7-day average, BMI, waist ÷ height, phase, phase plan, weight goal); body composition, progress photos, body / other / custom measurements.
- **Overview and Exercises are temporary** until their own steps: Overview = the calendar, then the former Stats content (phase, health and supplements stay there until they move to Settings in step 5); Exercises = the exercise list of Train › Progress (`exListHTML()`, still also in Train until step 4).
- Internals: new tab ids `mex` / `meas` (`navOf`, `go`, `goNav`, `TAB_ALIAS`); `tab "me"` only hosts the Statistics page; an open sub-page (`meView`) or Statistics shows on any Me sub-tab; old `pSub "me"` opens Overview; `meShow()` now picks sections by place (`window._meSec`), no chips.
- **Tested** (Chrome, her backup, 390 and 320 px, light and dark): the three sub-tabs, weight list page, chart periods, no new overflow, no errors. Reviewed by Serena in the app artifact first. Not tested on iPhone.

## 0.93h beta · 2026-12-26 · 7 colour themes, with paint that spreads when you change theme or light / dark

- **7 themes** (HQ spec `claude/bk-palettes-spec.md`, Serena): Farine (neutral, **default for everyone**), Tomate, Potager, Myrtille, Fraise, Banane, and **Prune = the plum look until now**, each in light and dark. Settings › Appearance › Theme: 7 swatches with their name, the chosen one has a dark border + ✓.
- **Only colours change:** page background (lightly tinted in each theme, cards stay near-white), cards, sheets, text, hairlines and the accent (buttons, active chips, tab bar pill, glows). Layout, fonts, shadows, corners unchanged. Functional colours stay the same in every theme: macros, success, warning, body maps; Tomate / Fraise use a plum "over target" so it never looks like their accent.
- **How:** `<style id="bk-themes">` (last style block) = role tokens per `:root[data-pal][data-mode]` mapped onto the old names (`--plum` → `--main-t`…); `applyTheme()` sets `data-pal` / `data-mode`, Prune keeps the old inline plum values. Theme saved in `prefs().look` (in backups), copied to localStorage `bk-look` and applied by a small script in `<head>` before the first paint (no flash).
- **Paint effect (Serena):** a see-through blot in the new accent, with a wet edge, spreads from the tapped button (theme or System / Light / Dark / Auto); everything recolours as its edge passes. The screen stays visible and usable (no overlay, no frozen snapshot); tapping again mid-spread restarts it from the new button. Instant with reduced motion. (`inkSwitch`, `themeInk`, `modeInk`.)
- **Contrast (audit M1 + spec):** every text ≥ 4.5:1 on 7 pages in the 7 themes, light and dark: day colours darkened just enough for their white letters (`dcFix`, also for custom day colours), day letters white in dark mode too, active chips on the theme tint, left / right warning text, plain links.
- **Tested** (Chrome, her backup, 390 and 320 px): contrast scan 7 themes × light / dark; Prune pixel-identical to 0.93g except the darker day colours; Focus with rest timer fits (390 × 844, 320 × 568); grow page, sheet, tab bar 74 px; theme kept after reload and in the saved data; paint effect interrupted 3 times in a row ends on the last choice with nothing left over. Not tested on iPhone.

## 0.93g beta · 2026-12-24 · Fix: Finish fits at 320 px; a tab tapped during a cancelled swipe opens

- **(a) To do 17, found by Claude Code in 0.93c:** at 320 px the live workout header (2 icon buttons, Focus, ⋯, Finish) was 29 px wider than the screen, so Finish stuck out on the right and the page could slide sideways (Serena's rule 2). Cause: the header got too full when the Focus toggle joined it (**0.84a**); measured already in 0.86b (21 px) and wider since. **Fix:** under 360 px the header's gaps go from 8 to 4 px and the Focus / Finish side padding is slightly smaller; heights and tap areas unchanged, nothing changes at 375 / 390 px.
- **(b) To do 17:** a tab tapped during the < 0.4 s return of a cancelled swipe was ignored. Cause: **0.93c** swallows every click while a slide runs (`body.tson`), tab bar included. **Fix:** a tab tapped during a slide is remembered (`_tsTap`) and opened as soon as the slide has finished (`goNav`); other clicks are still swallowed. No render wrapper (hooks rule since 0.93d).
- **Tested** (Chrome, her backup, touch emulation): header 288 / 288 px at 320 (was 288 / 317, page 333 px wide), Finish 238–304 inside the screen, list and Focus, light and dark; 390 px unchanged (Finish 303–374). Tab tap 80 ms into a cancelled swipe's return: old = stays on Today, new = opens Progress. No page errors.

## 0.93f beta · 2026-12-24 · Small audit fixes (M2, M3, M4, M7, M8)

- **M2:** while the passcode screen is up, the app, the tab bar, ＋ and "Back to top" are `inert` (no keyboard focus, not read out); removed when it opens. This screen only keeps curious eyes away, it doesn't protect the data.
- **M3:** the search fields (`.libsearch`: exercise library, recipes, icons…) show the plum focus outline around the whole pill.
- **M4:** dead code of the old cloud sync removed: `connect()`, `ensureMonth()`, the Firestore part of `save()`, the month loop in `exportData()`, the old photo upload; `db`, `uid`, `assets`, `timers`, `chains`. What was still useful in `connect()` is `persistAsk()` (asks the browser to keep the storage). `setLogDate`, `calJump`, `openStats` and `statNav` now draw at once. **Backup format unchanged.**
- **M7:** `WGER_RAW` authors: only the part before `@` is kept (17 rows).
- **M8:** the switch's wider thumb no longer sticks out on the right while a switched-on toggle is pressed.
- M1 (day colours) left out on purpose: the whole app is being redesigned.
- **Tested** (Chrome, fictional data): exported backup identical, character for character, to the one from 0.93c, and it restores; dates, calendar jump, statistics, copy yesterday; passcode screen locked / wrong code / opened; order of render calls and the whole 0.93d pass again at 390 and 320 px, light and dark; no page errors.

## 0.93e beta · 2026-12-24 · Saves grouped every 300 ms (audit lot 5)

- Every change used to rewrite all the data at once (several times for one tap). `localSave()` now only notes that something changed, and `saveNow()` writes once, **at most 300 ms after the first change** (non-stop typing doesn't push it back).
- **Nothing lost on closing:** `saveFlush()` writes at once when the app is hidden (`visibilitychange`) or closed / reloaded (`pagehide`), before an automatic copy (`preBackup`) and after a restore or a fresh start. While the app is hidden, every save is immediate.
- **Rules of 0.92e–g kept:** red banner when a write fails (up to 300 ms later than before; hiding the app tries again), nothing written while `_loadFail`, saves held while an automatic copy is being written. The empty `catch` around the B&K Prep targets (`bkTargetsWrite`) now logs its error.
- **Tested** (Chrome, fictional data): 20 saves in a row = 1 write; 1.5 s of non-stop changes = 4 writes; hide, close and reload right after a change keep it; full storage → banner → gone once it works; unreadable data untouched; copy holds then releases saves, with the state from before the change; restore. Whole 0.93d pass again at 390 and 320 px, light and dark, including reload during a workout.

## 0.93d beta · 2026-12-24 · One render, with "before" and "after" lists (audit I8)

- **I8:** `render` was wrapped 19 times (`const _r=render; render=…`), and the first render ran before 12 of those wrappers existed. There is now **one `render()`**: `BEFORE_RENDER` hooks, then `renderPage()` (the old base render), then `AFTER_RENDER` hooks. Each hook is a named function in its own `try`: one that fails is logged (`render hook: <name>`) and stops nothing else.
- **First render only when the whole script is loaded:** `firstRender()` is the last line of the script. A `render()` called earlier does nothing. If an error ever stops the script before that line, the `load` event still draws the app.
- **Same work, same order.** The 19 wrappers → 2 "before" + 18 "after" hooks (the calendar one had both parts):
  - Before: `calendarFrom` (tapped day's place) · `newDay` (`dayRoll`, 0.92x)
  - After: `motion` (`mvAfter`) · `playOnView` (`rvAfter`) · `recipeNames` (`recFit`) · `bodyMaps` (`bmAfter`) · `steppers` (`w4After`) · `focusFlag` (`body.focusfix`, `--navh`) · `logFood` (`lfPaint`) · `trainIntro` · `stretchCard` · `calendarDay` · `libraryRows` · `rdfQuestion` · `liveIntro` · `focusFit` (`fFit`) · `td6Question` · `liveStats` (`lsRefresh`; `updLive` still calls it too) · `mealLogged` (`fdScan`) · `calendarGrow`
- **Fixed by this:** the first meal logged after opening the app now gets its "Lunch logged" confirmation and the 10-minute check (0.93a's watcher missed it); questions about held imported sets (rdf / td6) come at opening instead of after the first tap; a Monday reached on the "Next week" view is settled at opening.
- `rollPlan`: the wait for its wrapper (0.92u) is gone since the wrapper is always there first; a planned Next week is still never cleared without it.
- `body.haslive` is set while the live bar is drawn (`renderPage`), no more check every 500 ms.
- **Tested** (Chrome, touch, fictional data, 390 and 320 px, light and dark): order of calls compared with 0.93c on 17 screens / states (identical); Today, Kitchen, Train, live workout, Focus with the rest timer, grow / shrink, tab swipe, meal logged / Undo / same meal, midnight, Monday roll-over (3 cases), reload during a workout, first run, unreadable data, offline; imported history unchanged; no page errors.

## 0.93c beta · 2026-12-15 · Swipe between tabs

- **Serena ("like Claude's sidebar"):** swipe left / right on a main page to go to the next / previous tab (Today · Kitchen · Train · Progress). The page follows the finger: going right, the next tab comes in from the right over the current page, which moves back slower and dims a little; going left, the page slides away to the right and shows the previous tab under it. Released early and slowly = back where it was (same scroll). At the ends the page resists and springs back. Tapping the tab bar plays the same slide in the right direction.
- Not started on things that already move sideways or take input: carousels and filters (Kitchen), the week strip, selectors, chips, fields, Focus, an open sheet / page, Settings, setup. Vertical scrolling unchanged. Train's daily intro waits for the slide to finish. Reduced motion: the swipe changes tab without sliding.
- How: `#app{touch-action:pan-y}` + pointer handlers; the current page is copied into `#tabghost` (`svgUniq` for body maps), the new tab renders into `#app` at once and both move with `tsSet(p)`; `tsEnd` finishes or reverts.
- Tested (Chrome, touch events, 390 px, her backup): Today → Kitchen → Train by swipe, Train → Kitchen, a short swipe stays, tab bar taps both ways, vertical scroll still scrolls; no page errors. Approved by Serena (GIF).

## 0.93b beta · 2026-12-15 · Details grow out of their list item and shrink back into it

- **Q (Serena; ui-design-standards § 7a):** a recipe card (Kitchen), an exercise row (library, My gym, plan) or a session (history, calendar) now **grows into a full page**; Back (‹, ✕, Escape, drag down) **shrinks the page into that item at its current place** (found again even if the list re-rendered or scrolled; a short fade if it's gone or off screen). Page → page: a record opening its session, and Back from that session to its exercise, swap pages without shrinking, so the last Back shrinks into the first item. The calendar's day panel grows out of the tapped day. Reduced motion: instant.
- Same sheets and exercise page as before (same content and buttons); sheets not opened from a list (＋ menu, menus, forms) are unchanged bottom sheets.
- How: `openSheet` / `showEx` wrappers add `.pgmode` + a clip-path grow (`pgMake`), `closeSheet` / `closeEx` shrink (`pgShrink`, `pgFind` = same `data-gk` or same `onclick`), `pgTake` for page → page; shares `gpClip` with 0.92z's `gpOpen`.
- Tested (Chrome, 390 px, light / dark, her backup): recipe, library, My gym, plan exercise, history session, calendar session, record → session → Back → exercise → Back; ＋ menu still a sheet; no page errors. Approved by Serena (animation shown slowed down).

## 0.93a beta · 2026-12-15 · A clear "meal logged" confirmation, and a check before logging the same meal twice

- **P (Serena: she logs meals twice, thinking it didn't save):** every way of logging food (Log food, recipe, Crous / eating out, Describe a meal, Photo of my meal, saved meal, planned-meal tick, copy yesterday) now ends the same way: the sheet closes, the pencil tick draws on Today's meal row (or next to kcal left), and a toast with a green check says "Lunch logged · 836 kcal" (date added when it's another day; "Déjeuner noté", "Collation notée" in French) with **Undo**; short vibration where the phone allows it.
- **Same meal again within 10 minutes** (same food / recipe / Crous, same day, same meal): "Already logged at 12:41. Log it again?" — Cancel removes the new entry (stock, cooked portions and the planned-meal tick given back), Log again keeps it.
- How: one watcher after every render (`fdScan`) sees new entries on the day shown right after a tap; nothing new is stored. No toast at start-up or when changing day. Reduced motion: no tick, toast still shown.
- Tested (Chrome, 390 px, light / dark, EN / FR, her backup): planned lunch tick, recipe from Log food, Crous, Describe a meal; re-log → question; Cancel → 1 entry; Log again → 2; Undo → 1; day change → nothing. Old version: no message at all. No page errors. Before / after approved by Serena.

## 0.92z beta · 2026-12-15 · App mode "Full", new My body and My gym tiles, first grow-into-page

- **M (Serena):** Settings › App mode: "Nutrition + training" is now **Full / Complet** (also in the friend links, share text and first-run choice). Icons sit above the name, so the three options fit at 320 / 375 / 390 px in English and French (they spilled out of the selector before).
- **N (Serena: "boring and soulless"):** My body and My gym tiles redone (own class `.ptl`): soft filled tiles, small plum icon + name, big value with its unit right after it, the whole tile focuses its field. My body on 2 columns (Age, Height, Sex, Activity). **Weight:** one tile, current weight (latest weigh-in) → pulsing arrow → goal (plum); start weight still editable below. **Daily target:** one panel with the target and a protein / carbs / fat bar with grams (maintenance and the "vs maintenance" pill removed, Serena). My gym: Refill, Wait (now "30 min" never cut), Per refill with icons; Wait on its own line under 360 px. Every value and field kept.
- **Painful joints / Foods I avoid:** two small buttons (icon + count). Tapping one **grows into a full page** (Selected = tap to remove, Tap to add, Other…); **Back shrinks it into the button**, at its current place. First use of the grow / shrink helper (`gpOpen` / `gpClose`, ui-design-standards § 7a) that Q will reuse.
- Checked in Chrome at 320 / 375 / 390 px, light and dark, English and French: every select / value fits its tile, values save (age, activity, goal weight, wait, kcal per refill, joints), no page errors. Before / after approved by Serena.

## 0.92y beta · 2026-12-15 · "Start a new week" removed

- **D, second part (Serena: "remove it"):** since 0.92u the week rolls over by itself on Monday and takes what was planned in Next week, so the "Start a new week" button in Kitchen › Plan & groceries only wiped this week's meals, grocery ticks and cooked portions in one tap, with no undo. Removed with its `newWeek()` function; the This week / Next week switch now takes the whole row (`.pwseg`).
- **C:** already fixed (Serena, 15 Dec), nothing to do.
- **Tested** (Chrome, 390 and 320 px, light and dark): no button left, switch full width (16–374 px at 390), This week ↔ Next week still switch; no page errors.

## 0.92x beta · 2026-12-15 · Fix: Today moves to the new day after midnight

- **HQ check (Serena's screenshots at 01:06 / 01:08, 15 Dec):** the same week showed "6 days left" then "7 days left", carbs 266 → 242 g, fat 69 → 63 g, empty rings then filled. Those are two different days: Tuesday 15 (6 days left, nothing logged yet) and Monday 14 (7 days left, Monday's meals and targets). Cause: Today's day (`logDate`) was set once when the app opened (behaviour from the first versions): an app left open or brought back after midnight kept showing yesterday as if it were today (week budget, days left, macro targets and rings all follow that day).
- **Fix:** `dayRoll()` before every render: when the date has changed and Today was on "today", it moves to the new day; a day picked on purpose (week strip, date) stays. Also checked when the app comes back to the screen and once a minute while it stays open (not while a sheet is open or a field is being typed in).
- **Tested** (Chrome with a fake clock, Paris time, her backup): opened Monday 14 at 23:58, 4 minutes later: old version still Monday / "7 days left"; new: Tuesday 15 / "6 days left"; with Saturday 12 picked, it stays on Saturday. No page errors.
- Training-day / rest-day targets come from the day shown, so they now switch with it.

## 0.92w beta · 2026-12-15 · Fix: ＋ menu and Today's meals card in one card with flat rows

- **L (Serena):** the ＋ menu ("A little check-in": Log food, Describe a meal, Photo of my meal, Water, Weight, Start a workout, I drank yesterday) showed each row as its own shadowed card touching the next, and Today's planned meals (Lunch / Dinner / Snack) looked like shadowed cards inset in their card. Cause: **0.92d** (bk-polish: a shadow on every `button`); the ＋ menu rows weren't in a card, so 0.92i's flat-row rule didn't reach them, and the meal rows (`.plrow`) weren't in the flat list.
- **Fix:** the ＋ menu rows sit in one card (`.box.fabbox`), so they get 0.92i's iPhone Settings rows (flat, hairline separators lined up with the text, tint on press). Today's meal rows: `.plantoday .plrow` added to the flat list (rest and `:active`), rows reach the card's sides, inset hairline instead of the full-width border, plum tint on press, no scale, corner rows concentric with the card.
- **Tested** (Chrome, 390 and 320 px, light and dark): ＋ menu 6 rows and Today 3 meal rows: no shadow, inside the card (1 px from its border), nothing cut off; no page errors.

## 0.92v beta · 2026-12-15 · Fix: the duration number counts up like volume and workouts

- **I (Serena):** in Train › Progress, the big number of the weekly chart counted up from 0 for Volume and Workouts but not for Duration. Cause: **0.89d** (play on view) and `countUp` only animate a text with a single number, and a duration like "1h25min" has two.
- **Fix:** the duration number carries its value in minutes (`data-min`); play on view (`rvHold` / `rvPlay`), between-render changes (`mvAfter`) and `countUp` count those minutes and write each step with `fmtMin` (0 min → 10 min → … → 1h25min).
- **Tested** (Chrome, 390 px, her backup + an 85 min workout this week): old version: "1h25min" from the start; new: 0 min, 10 min, 30 min, 59 min, 1h08min … 1h25min; Volume and Workouts unchanged. No page errors.

## 0.92u beta · 2026-12-15 · Fix: the week planned in "Next week" is there on Monday

- **D (Serena):** meals planned in Kitchen › Plan & groceries › Next week were gone when that week became this week. Cause: **0.89q** put the "Monday promotes the planned week" rule in a wrapper defined near the end of the script, but the app's first render runs before that line: the old `rollPlan` cleared the week first, and the wrapper then deleted the planned week as out of date. Second case, also from 0.89q: if the app was left on the "Next week" view, `planFlip` replaced last week with an empty week and the planned week was deleted the same way.
- **Fix:** the old `rollPlan` doesn't clear the week while a Next week is planned (or shown) and the wrapper isn't installed yet: it waits one tick and renders again (`window._rollW`). The wrapper first handles a Monday reached on the Next week view: last week is archived, the planned week stays, cooked portions carry over.
- **Tested** (Chrome, her 1 Dec backup, page reloaded on Tuesday 15 Dec with last week 7 Dec planned + next week 14 Dec planned): old version: this week empty in both cases; new: Monday dinner, Tuesday lunch and Wednesday dinner planned, today's lunch shows in Today, nothing left in Next week, no page errors. Without a planned Next week the week is still cleared on Monday as before.

## 0.92t beta · 2026-12-15 · Fix: Crous meal from Today; logging stays on the day you're looking at

- **A (Serena):** in Today's meals card, the "Lunch · Crous" row (＋) did nothing. Cause: **0.86a** (Today redesign) reused `logSlot`, whose Crous branch only switched the old log page to its Crous form, a page Today no longer shows. **Fix:** the row opens the Log food sheet on its Crous form for that meal; when the Crous meal is saved, the row is marked done (✓, `slotsDone`) like the other planned meals.
- **B (Serena):** going back to yesterday in Today and tapping Log food jumped back to today. Cause: **0.83c** made Today's Log food button go through the ＋ menu's `fabFood`, which always set the day to today. **Fix:** `logDayShown()`: Log food, Describe a meal and Photo of my meal log on the day shown in Today; from another tab they still log today.
- **Tested** (Chrome, her 1 Dec backup, 390 px, Today on Mon 14 Dec with a Crous lunch planned): old version: Log food → 15 Dec, Crous row → nothing; new: Log food stays on 14 Dec, Crous row opens the Crous form, "Log Crous meal" adds the meal to 14 Dec as lunch and ticks the row. No page errors.

## 0.92s beta · 2026-12-14 · Focus fits one screen again
- 0.92r made the "Refilled" button under the rest timer 44 px tall (36 before), so Focus scrolled ~8 px more on 375 × 667 and 320. It keeps its 36 px look now; the Focus header buttons keep theirs (40 / 32 / 42 px). All of them get a 44 px tap area with an invisible `::after` (buttons spec § 2, small chips).
- Checked 390 × 844, 375 × 667 and 320 × 568 with the rest timer, light and dark: same Focus layout as 0.92q to the pixel, tap area 44 px on each button.

## 0.92r beta · 2026-12-14 · Buttons, pills and corners (HQ spec claude/bk-buttons-spec.md § 0–6)
- **One rule for button padding**, in one "Buttons" section at the end of `#bk-polish-fix` (the four layers merged; `.chip.on` defined once): main buttons (class-less), ghost, small, chips, chip / filter rows and the selector thumb reach 44 px tall by themselves (tap target built in), with optical side space; a smaller button = a smaller font only. Small buttons, ghost small and chips go from 24–32 px to 44–46 px.
- **Pills:** radius = half the real height. Icons (`.i`) sit `--py` from the edge at either end. `text-box` trimming removed from chips / selector tabs.
- **Corners (nested radius):** big buttons, tiles and cards inside a card = 7 px; in sheets and on the page = 10 px; inner cards 6 → 7 px. `.edge-fit` for things flush with a card's edge.
- **Removed:** the unused 120 ms `:active` scale on buttons and the hover brightening (no hover on iPhone). Press, focus and disabled unchanged.
- **Unchanged on purpose:** one-off buttons (Today tiles, set circles, rows in cards, stretch rows, ✕, steppers…) keep their own styles (all new rules are `:where()`, specificity 0), tab bar (74 px), rest timer, ＋ and workout bar positions.
- Checked 390 × 844 and 320 × 568, light and dark, button by button against 0.92q on 12 screens: only the kinds above changed, no text cut, no errors. Focus still fits 390 × 844 with the rest timer; on 375 × 667 / 320 it scrolls ~8 px more than before. Before / after approved by Serena.

## 0.92q beta · 2026-12-13 · Fonts, barcode scanner and PDF reader come from our own site (audit I7)
- **No more scripts or fonts from other sites:** the barcode scanner (ZXing 0.21.3), the PDF reader (pdf.js 3.11.174) and the two fonts (Figtree, Bricolage Grotesque) are now files of the app itself (`vendor/`, `fonts/`), in B&K and in B&K Prep. Before, they came from jsDelivr, cdnjs and Google Fonts with nothing checking them: a broken or hacked CDN could have read your data and AI key. The library files are the exact npm packages (checked: same bytes as the old CDN files), and the app checks them before running (`integrity`, sha384).
- **Work offline from the first open:** fonts, scanner and PDF reader are saved with the app when it installs (B&K `body-kitchen-v92q`, Prep `bk-prep-v6`); nothing from another site is saved any more.
- **Scanner that fails to load:** clear message (EN / FR) instead of "No camera here", and tapping Scan again really retries (before, a failed load counted as "already loaded").
- Same look: same fonts, same weights (latin + latin-ext). No change to your data.
- Tested in Chrome (local copy, B&K and Prep): online and with the server off: page, fonts, scanner library, PDF text; wrong hash = refused, tag removed, retry OK.

## 0.92p beta · 2026-12-13 · Offline: B&K and B&K Prep stop deleting each other's saved copy (audit I4, I5, M5, M6)
- **B&K and B&K Prep keep their own offline copy:** each app's update used to delete the other app's saved copy (same website), so after updating one, the other wouldn't open without a connection until it was opened online again. Now each only clears its own old copies. (`sw.js` and `prep/sw.js`: `PREFIX`)
- **An error page never replaces the saved copy:** if GitHub answers with an error (during an upload, an outage…), the app opens from its saved copy instead of an error page, and the error isn't saved. B&K Prep also no longer waits forever on a weak connection (4 s, like B&K). On update, the saved copy is taken fresh from the server, not from the browser's own short-term cache.
- **Fonts and scanner / PDF libraries really saved for offline:** they were copied too late and the copy failed. Open Food Facts results and AI requests are no longer kept in the app's offline copy (they used to pile up there, stale). (`RUNTIME`)
- B&K's offline worker leaves B&K Prep's pages to Prep's own worker. No change to your data.
- Tested in Chrome (local copy): see the commit.

## 0.92o beta · 2026-12-13 · Fix: Live workout stats follows the workout; Set types list scrolls

- **Bug 1 (Serena):** the Live workout stats sheet (volume and sets totals, "Sets performed" radar, big body map) didn't change while it was open: it was built once when opened (since **0.19**, when the sheet was added). Its numbers were already computed from the workout as it is now (sets added / removed, exercises added / removed), but only when the sheet was reopened. **Fix:** `lsCardsHTML()` builds the two cards from `A().ex`; `lsRefresh()` repaints them in place (same slide, `lsFit`) after every `render()` and `updLive()` while the sheet is open.
- **Bug 2 (Serena):** the "Set types" panel was cut at the bottom and couldn't scroll on iPhone. Cause: **0.67d** (drag down to close sheets / keep the page still) blocked every finger move inside a card whose card itself doesn't scroll, so a list that scrolls inside the card (Set types) never moved. **Fix:** when the finger is on a list that scrolls inside the card, the list scrolls; the move is only blocked at its top and bottom ends (so the page behind still never moves). A card is no longer closed by dragging down while its inner list is scrolled.
- **Tested** (Chrome, touch, her 1 Dec backup): old version: stats stuck at 0 / 14,633 · 0 / 22 after adding, ticking and removing; new: 0 / 16,073 · 23 after adding a set, 800 / 16,273 · 1 / 23 after ticking one, 1 / 19 after removing an exercise (= the workout's real totals), radar and body map follow. Set types: old = list stuck at the top; new = scrolls to the last type (PO), OK button always visible below the list, 390 × 844 and 320 px, light and dark. Edit workout still scrolls and still closes when dragged down from the top. No page errors.

## 0.92n beta · 2026-12-13 · Stretches play in a full-screen pop-up, one at a time
- Tapping ▶ Start (or a stretch's ▶) opens a full-screen pop-up with one stretch at a time: name, side / direction, a big countdown, progress bar, "Next: …", stop / pause / skip, "2 / 6" and progress dots. It moves to the next stretch on its own (same timing, sounds and get-ready time as before); ✕ goes back to the list; it closes after the last stretch. No more scrolling inside the Focus card while stretching (Serena).
- White text on plum (hold) / blue (get ready) in light and dark; fits 390 × 844, 375 × 667 and 320 × 568; instant with reduced motion.

## 0.92m beta · 2026-12-13 · Stats: weekly sets chart on the body map; Edit workout counts working sets
- Progress › Stats: the body map is now a 2-slide carousel. Swipe (or tap a dot) to see this week's sets per muscle group as a radar (same chart as Live workout stats), with the week's total. Slides the same height, nothing overflows; dots are 28 × 44 px taps (Serena).
- Edit workout: the "N sets" under each exercise counts working sets only (no warm-up W / feeder FE), e.g. Lever Hip Thrust with 1 W + 3 sets shows "3 sets" (Serena).
- Checked at 390 and 320 px, light and dark.

## 0.92l beta · 2026-12-13 · Fix: position (PO) sets in Edit workout get one box per position

- **Bug (Serena's screenshot, Lever Seated Hip Abduction):** in Edit workout a PO set had a single REPS box ("15") while PREVIOUS showed "10+10" and the live workout has one box per position. Cause: **0.69g** gave position sets one box per position (`posInputs`) in the live workout only; the Edit workout rows (`rowsHTML`, since 0.63) kept the plain reps box.
- **Fix:** Edit workout shows one reps box per chosen position (same positions as the live workout, `posSel`), saved as "15+12" (`planPosSet`); an empty box takes its grey suggestion; an old single value ("15") counts for every position. The live workout reads these as the grey suggestions of each position box (list and Focus).
- **Tested** (Chrome, her 1 Dec backup, 390 and 320 px, on top of 0.92k): old version = 1 box; new = 2 boxes (forward / back), typing 12 in "back" saves "15+12", live workout suggestions 15 | 12 and 15 | 15; boxes fit (51 px at 390, 39 px at 320); no page errors. Imported history untouched (plan only).

## 0.92k beta · 2026-12-13 · After a workout: choose which changes to keep
- "You changed this workout" now lists **every** change (no more "and 3 more") with a checkbox each: exercise added, exercise not done (remove it), exercise order, sets / set types per exercise, supersets, progression method. All ticked by default; untick what should stay as before. Button: "Keep all changes" / "Keep 2 of 4" / "Change nothing"; "Untick all" / "Tick all"; "Change something" applies the ticked ones then opens Edit workout; "Keep the plan as it was" unchanged. Undo bar as before (Serena).
- An added exercise and a skipped one are two separate ticks (no "swapped for" pairing), so one can be kept without the other.
- Fix (since 0.89j): keeping the sets done no longer drops the plan's warm-up / feeder sets (Leg Press 2 W + 3 sets + 1 extra became 4 sets; now 2 W + 4).
- Checked at 390 and 320 px, light and dark; history never changes.

## 0.92j beta · 2026-12-10 · Tab bar: one plum pill, smaller icons
- 0.92d drew the plum pill twice (on the `.ic` span and on its `svg`): a pale pill with a darker one inside. Now one pill, on the span: 52 × 30 px, same plum as the darker part before (26 %), pill-shaped (Serena: not round). Icons 20 px instead of 24 (all 4 tabs).
- On press only the icon shrinks (scale .86); the pill and the button stay still.
- The tab bar keeps its 74 px height (`.ic` padding 5px 16px + margin 3.2px), so the workout bar, the ＋ and the rest timer stay exactly where they were (0.92d +8 px). Tap area = the whole button (96 × 62 px at 390, 78 × 62 at 320). Checked light / dark, 390 and 320 px, before / after shown to Serena.

## 0.92i beta · 2026-12-10 · Fix: Settings and Progress › Health rows look like iPhone Settings again

- **Bug (Serena):** since **0.92d** (bk-polish: global `button` relief), every row inside a card (Calories, Macros, Personal details, Painful joints, Download backup…, Health) was a small raised card inside the big card; 0.92h had extended that relief to the file-picker rows.
- **Fix:** rows inside a `.box` are flat, iPhone Settings style: one card per section, rows reach the card's sides, hairline alpha separator lined up with the text (hidden around the pressed row), light plum tint on press (no scale, no shadow, no border per row), first / last rows follow the card's radius (card radius − border − padding). `.box .sheetbtn` added to the flat-button list in `#bk-polish-fix` (rest and `:active`). My body tiles: no shadow, alpha hairline, inner radius `--r-btn`, light tint while editing.
- **Tested** (Chrome, 390 and 320 px, light and dark): Settings 20 rows + Health 3 rows, no shadow, no border, inside the card, nothing cut off, no sideways scroll, tint on press; no page errors. Sheets (bottom menus) unchanged.

## 0.92h beta · 2026-12-10 · Fix: Settings › Data rows all look the same
- Settings › Data: "Restore from backup" and "Import workouts (CSV)" were flat while the other rows (Download backup, Automatic copies, Export, Redo setup) had the raised card look. Cause: **0.92d**'s polish layer gives its relief to every `button`, and these two rows are `<label class="sheetbtn">` (they open a file picker). `label.sheetbtn` now gets the same relief, hover and press as the button rows, plus a focus outline. Also fixes "Photo of my meal" and "Add photo" in their sheets. Checked in light and dark: same shadow on all six rows (before: none on the two labels). (Serena, 10 Dec)

## 0.92g beta · 2026-12-10 · Old automatic copies are kept until you delete them (urgent fix to 0.92f)
- Copies made before 0.92f (before 0.85a, before 0.91e, before exercise catalog v4 / v5) are **never removed or overwritten automatically** any more. "Keep the 2 most recent" only applies to copies made from 0.92f on. If an update would need the same name, the new copy gets its own name. (`bkIsOld()`, `bkPrune()`, `preBackup()`)
- Settings › Data › **Automatic copies on this phone**: old copies are marked "Old copy" (", downloaded" once you download them), and a **Delete old copies** button removes them after asking (it says how many haven't been downloaded yet). (`bkDelOld()`)
- Note: 0.92f, opened on a phone, may already have removed the oldest copies (before 0.85a / before 0.91e) about 5 s after opening; those can't be brought back by the app.
- EN + FR. No change to your data or imported history.

## 0.92f beta · 2026-12-10 · Automatic copies you can trust (audit I1, I2, I3)
- **Before a restore:** restoring a backup (file or automatic copy) first saves a copy of your current data on the phone. If that copy can't be saved, nothing is replaced and the app says so. (`importText()`)
- **Before an update changes your data** (exercise catalog…): the app no longer saves the changed data until the automatic copy is really written. If the copy fails, a red banner says your changes are on hold, with **Download** (the copy) and **Continue**; close the app instead and it simply tries again next time. (`preBackup()`)
- **Only the 2 most recent copies are kept** (older ones are removed only after a new one is written; extra old ones are tidied a few seconds after opening). Settings › Data › **Automatic copies on this phone**: date, Download, Restore. This replaces the "Backup from before 0.85a" button.
- **Lighter start and smaller backup files:** automatic copies (and kept unreadable data) are no longer loaded as photos at start, nor put inside a downloaded backup; restoring an old backup file that still contains them doesn't write them back.
- Restoring a backup without photos (an automatic copy) keeps your photos. EN + FR. Nothing written while unreadable data is waiting for your choice (0.92e). No change to imported history.
- Tested on a copy with made-up data in Chrome (details in the commit).

## 0.92e beta · 2026-12-10 · Saving can no longer fail silently (audit C1, C2)
- **Storage full:** if the phone refuses to save (app storage full), a red banner now says so at the top, with an **Export backup** button, instead of still showing "Saved on this device" while changes were being lost. It goes away by itself as soon as a save works again ("Saved again"). (`localSave()` → `saveFailShow()`)
- **Unreadable saved data:** if the saved data can't be read when the app opens, the app no longer starts empty and saves over it. It keeps the unreadable copy (also on the phone, in IndexedDB as "corrupt-…"), writes nothing (not even B&K Prep's targets, nor a pre-migration backup), and asks: **Restore a backup**, **Download the unreadable data** or **Start fresh** (asks first). (`localLoad()` → `loadFailShow()`)
- EN + FR. No change to data, migrations or imported history. Tested on a copy with made-up data in Chrome: storage full (banner, then gone after freeing space), broken JSON and "null" (nothing overwritten, copy kept, an existing pre-migration backup untouched, restore and start fresh both work), normal data (unchanged, imported sessions identical after reload).

## 0.92d beta · 2026-12-10 · Tactile polish (bk-polish-v2) + fixes
- CSS only, no JS changed (except the version). HQ's block `claude/bk-polish-v2.md` pasted as is before `</head>` (`<style id="bk-polish">`): deeper shadows with a light top edge on buttons and cards, soft gradient in the calorie counter, sheen on gauges (shine when a gauge is full), blurred tab bar with a pill behind the active icon, gradient rest timer, Focus "Complete set" that presses down 4 px and an outlined "next" button, redrawn grocery checkboxes, spring press feedback on chips, cards and calendar days.
- Fixes after testing (`<style id="bk-polish-fix">`, Serena's OK): selected chips keep their plum text (white on the pale chip had 1.3 contrast); unselected selector tabs, See all, Today's week strip, `.small`, `.rirb`, `.focustog`, `.strrow` stay flat (no shadow); the tab bar is 8 px taller, so the ＋, the workout bar and the rest timer are lifted 8 px (same gaps as before).
- Tested in Chrome, 0.92c vs 0.92d, light / dark, auto and forced themes, 390 × 844, 375 × 667, 320 px: no contrast drop, no overlap, sheets unchanged (0.90m), reduced motion stops the new animations, keyboard outline visible, no errors. Focus still fits 390 × 844 with the rest timer; on 375 × 667 it scrolls ~12 px more than before.

## 0.92c beta · 2026-12-09 · Selectors: the highlight slides and stretches
- Every segmented selector with a highlighted tab (Calendar / Stats, Recipes / Plan & groceries, Train's Plan & log / Library / History / Progress, This week / Next week, Female / Male, 3M / 6M / Year / All…) now has one highlight that slides to the new tab: the edge on the side it goes leaves first and fast (0.36 s, ease-out), the other edge follows (0.55 s, ease-in-out), so it stretches then tightens on the new tab. Both directions, any tab width; it re-fits when the screen size changes and keeps going if the screen redraws mid-slide. Instant with reduced motion. Not the bottom tab bar; List / Focus is a single toggle, so unchanged. (Serena, "slidePill")
- Checked at 390 × 844 and 375 × 667, light and dark: the highlight sits exactly on the selected tab, nothing overflows the selector.

## 0.92b beta · 2026-12-08 · Leg press by foot position
- Five leg press exercises, each with its muscles, area, machines (Leg press pin-stack + Linear Leg Press 45°) and a note: **Leg Press** (feet in the middle, quads + glutes), **Low-Foot Leg Press** (quads), **High-Foot Leg Press** (glutes), **Wide-Stance Leg Press** (glutes + adductors), **Leg Press Calf Raise** (calves). All marked at your gym. (Serena, `claude/bk-review-apply-3.md`)
- Big-library duplicates merged: Mid-Feet Leg Press → Leg Press; Low-Feet Leg Press → Low-Foot Leg Press; Leg press, feet high → High-Foot Leg Press (her 1 Oct sets, 108 kg × 20, follow); Leg Press Toe Press, Calf Press Using Leg Press Machine, Calf Press Leg Press → Leg Press Calf Raise.
- Her logged "Leg Press" history and program day L stay on Leg Press. Catalog v5: automatic backup first ("backup-pre-catalog-5"); imported Lyfta entries whose name would change are held and the app asks (none in her data). The exercise page's "target" now follows the reviewed main muscle.

## 0.92a beta · 2026-12-08 · Triceps review (catalog v4, To do 6: review-apply-2 §0–6, 8, 9)
- Exercise catalog v4: 176 old names now point to the reviewed names (Lyfta, sections 1, 2, 8, 9), and the 70 reviewed Triceps exercises get their machines, handles, gear, primary and secondary muscles, family and equipment.
- Triceps heads (long, lateral, medial) count as triceps on the body maps.
- Gym gear: "Triceps press (dip)" and "Dip belt" added, "Iso-Lateral Seated Dip" removed.
- Workout plans and slots use the new names.
- Before migrating, the app saves a backup ("backup-pre-catalog-4"). Imported Lyfta entries whose name would change are held and the app asks first. Entries already approved: the 4 "Triceps pushdown" sessions → Cable Straight-Bar Pushdown, the 11 Aug 2025 "Incline Bench Press" → Barbell Incline Bench Press.
- The 14 May 2026 imported "Overhead triceps extension" moves to Cable Rope Overhead Extension (approved).

## 0.91t beta · 2026-12-08 · Focus: long press to change a set's type
- Focus, set circles (1, 2, 3…): a short tap only selects the set again; **holding it (~0.5 s)** opens the set type (warm-up, left / right, drop set…). The type sheet no longer opens on every tap. (Serena)

## 0.91s beta · 2026-12-08 · Focus in the Claude preview: page no longer scrolls under the toolbar
- In the Claude app preview, the Focus screen could end up scrolled: a big gap under "Train", the toolbar (List / Finish) stuck lower down and covering the top of the Duration / Volume / Sets box (Serena's screenshot; the installed app was fine). Focus is one fixed screen, so the page now goes back to the top whenever it scrolls (not while typing; after the keyboard closes instead), and the toolbar is no longer "sticky" in Focus. Reproduced with a forced scroll in Chrome; the exact Claude preview can't be run here.

## 0.91r beta · 2026-12-08 · Focus fits one screen; opens on the last exercise you logged
- **Focus fits the screen:** when the exercise card would need scrolling, the app tightens it step by step until everything shows down to "Rest 3:00": smaller gaps; then the "Train" page title goes and the rest timer's label stays on one line; then smaller inputs and buttons (taps still ≥ 44 px) and the "x / 3 sets done" line goes (the set circles already show it); last, the Rest link moves next to Complete set. Nothing changes when it already fits. Checked with the rest timer on: fits on 390 × 844, 396 × 859 and 375 × 812 (light and dark); on a very small phone (375 × 667) the card still scrolls a little. Stretch cards unchanged. (Serena's screenshots)
- **Focus opens on the last exercise logged:** every set you tick (list or Focus) remembers its exercise; switching to Focus goes to that exercise, or to the next unfinished one if you just finished it. (Serena)

## 0.91q beta · 2026-12-08 · Exercise page: no colour legend above the body map
- Exercise page, About tab: removed the "● Primary ● Secondary" legend above the body map, since "Primary muscles" and "Secondary muscles" are listed just below with the same red / blue dots. The Female / Male switch stays on the right. Checked light and dark, 390 and 320 px wide, nothing cut off. (Serena)

## 0.91p beta · 2026-12-08 · Fix: bottom bar stuck in the middle after typing
- iPhone (installed app): after typing (e.g. a note or a set) and closing the keyboard, the bottom tab bar and the rest timer could stay where the top of the keyboard was, in the middle of the screen, with the page visible under them. Cause: a known Safari behaviour with fixed bars and the keyboard; the app never corrected it (since the tab bar exists). Now, when typing ends (no field focused) or the visible area grows back, the page is nudged by 1 px and the fixed bars are repainted, so Safari puts them back at the bottom. Can't be tested on Safari here; checked in Chrome that nothing moves and no errors. (Serena's screenshot, 8 Dec)

## 0.91o beta · 2026-12-07 · The big map in Live workout stats fills up set by set
- Serena meant the **big body map in "Live workout stats"** (tap the Duration / Volume / Sets box), not the small one. Now:
  - **Live workout stats, big map:** starts with the workout's muscles grey with a dark outline, and each one turns red (main) or blue (secondary) as its sets are done, full colour when all its planned sets are done (warm-ups don't count; secondary = half a set). A third legend item "To do" explains the outline. Skipped or swapped exercises leave their muscles grey and outlined, so you see what's left.
  - **Small map in the box + the live intro:** back to the whole workout (all its muscles red / blue), so the intro's big map lands on the same picture. (0.91l–m had made the small map empty and filling.)
- Light map box as before; fits the card. (Serena's screenshots, 7 Dec)

## 0.91n beta · 2026-12-07 · Fix: "No longer needed" after a new scan
- Improve from your scan: "No longer needed" proposed removing Chin Tuck, Rear Delt Fly, Glute Bridge, Cable Single-Arm Row and Half-Kneeling Hip Flexor Stretch although the same sheet said the 7 Dec scan still shows forward head, a rounded left shoulder (worse, 3 → 6.9 cm) and pelvic tilt. Cause: those five were added on 14 Nov by the AI scan analysis with the reason "ai" + free text ("forward head", "rounded shoulders", "pelvic tilt") instead of a problem key, and `impPlan()` offered every "ai" addition for removal as soon as a newer scan existed, whatever it showed.
- Now each addition is tied to its problem (AI ones by their reason text: forward head → head, rounded shoulders → shoulders, pelvic tilt → pelvis, knees → valgus, mobility → shoulder mobility) and is offered for removal **only if the latest scan no longer shows the problem and it is clearly better**: at least 10 % under the threshold (head < 2.7 cm, shoulder < 2.7 cm, pelvis < 5.4 cm) or 3° better for angles (legs / arms ≥ 173°). Unknown reason or missing measurement = kept. Tested on her data with a scan like hers: nothing offered (before: those 5). (Serena, 7 Dec)

## 0.91m beta · 2026-12-07 · Live workout intro: big map shows the whole workout done
- Live workout intro: the big body map in the centre now shows **all the workout's muscles completed** (main red, secondary blue, as if every set were done); while it shrinks onto the small map, the small map's empty state (outlines only) fades in over it, so it lands on the empty map that then fills set by set (0.91l). Before (0.91l): the big map was empty too. Light and dark checked, fits the screen. (Serena)

## 0.91l beta · 2026-12-07 · Live workout body map fills up set by set
- Live workout, small body map in the Duration / Volume / Sets box: the workout's muscles are **outlined and empty** at the start and **fill up as you do their sets**, toward red (main muscles) or blue (secondary only), in steps of a third, full when all their planned sets are done (warm-ups don't count; a secondary muscle counts half a set). If you skip or swap an exercise, its muscles stay empty, so you see what's left to train. Each step flashes once on the map (none with reduced motion). Before: muscles tired recently in plum, +1 per set. Light and dark checked; the map keeps its 52 px size in the box. The live stats sheet's big map is unchanged. (Serena)

## 0.91k beta · 2026-12-07 · Train card body map shows today's workout
- Train, the day card's body map: now shows **the muscles of the day's workout**, like the end-of-workout summary: main muscles red, secondary blue, the rest neutral (light and dark). Before: muscles tired recently in plum with today's muscles outlined. Cardio-only days keep the old recovery map. The Train intro (0.89p) plays the same red / blue map big, lights it up and lands it in the small one (copy through `svgUniq`). The map keeps its size in the card (92 px), nothing cut off. (Serena)

## 0.91j beta · 2026-12-07 · Fix: rep range tag on program exercises
- Live workout (list + Focus): exercises that come from her program (e.g. Leg Press 10–12, Lever Hack Squat 6–8, "Rep range, set by set") never showed their peach "… reps" tag; only exercises added outside the program did. Cause: **0.90o** skipped program exercises (`e.plan`) in `lvRangeOf`. Now every exercise on "Rep range, set by set" shows it, next to the name, in both views; pyramid / other methods unchanged. Tested on her data: tags fit the card, no overlap with the handle or ⋯. (Serena's screenshots, 7 Dec)

## 0.91i beta · 2026-12-02 · Live workout intro; live stats map copies fixed
- **Live workout intro** (To do 12): when you start a workout, the day's big body map appears in the centre with the workout's name over a blurred page, lights up, then shrinks and lands in the small body map of the Duration / Volume / Sets box (~1.5 s). Once per workout, only right after Start (a workout already running doesn't replay it), a tap skips it, nothing with reduced motion. The stretch welcome waits until it's done. Fits the screen between the notch and the home bar (`dvh`, safe areas). (Serena)
- **Live stats box → stats sheet (0.90v):** the flying copies of the body map now get their own ids (`svgUniq`, like the Train intro fix in 0.91g). They shared ids with the hidden original, which Safari may not draw: possibly the "something wrong with the live stats body map" Serena saw. Tested in Chrome only.

## 0.91h beta · 2026-12-01 · "Pec deck rear delt fly" merged into Rear Delt Fly
- "Pec deck rear delt fly" (a big-library duplicate of the same machine, added to her workout by the 14 Nov scan for rounded shoulders) → **Rear Delt Fly**: the workout shows Rear Delt Fly with its scan note, any history under the old name joins the machine's. Catalog v3 (`EXCAT_V` 3); the app saves a full backup on the phone before any catalog change from now on (`backup-pre-catalog-<v>`). (Serena)

## 0.91g beta · 2026-12-01 · Fix: Train body maps (intro and small map)
- **Installed app, Train intro:** the big body map didn't show, only the small one at the end. Likely cause (since the intro, **0.89p**): the big map is a copy of the card's map, which is hidden during the intro; the copy kept the same clip-path / gradient ids and its `url(#…)` pointed at the hidden original, which Safari doesn't draw. Copies now get their own ids (`svgUniq`, also for the glow copy, 0.89i).
- **Claude preview, Train:** after visiting another tab and coming back, the small body map stayed empty until you scrolled. Cause (play-on-view, **0.89h**): the map waits on its first frame until the page reports it's in view, and the preview on iPhone only reported after a scroll. Now anything already well on screen plays after ~0.5–1.3 s even if that report never comes. Same for numbers, rings and charts that wait the same way.
(Serena, 1 Dec; tested in Chrome with the report switched off: before, the map stayed on hold; after, it shows. Safari itself can't be tested here.)

## 0.91f beta · 2026-12-01 · Backup before the 0.91e renames
- Before the Rear Delt Fly / Pec Fly renames run on a phone, the app now saves a full automatic backup on that phone (`backup-pre-0.91e`, like the one before 0.85a). 0.91e was live for a few minutes without it.

## 0.91e beta · 2026-12-01 · Rear Delt Fly and Pec Fly (same machine)
- Exercise review part 2 §7 (Serena's OK + HQ, 1 Dec), catalog v2 (`EXCAT_V` 2):
  - **Lever Seated Reverse Fly** + **Reverse pec deck** → **Rear Delt Fly** (the 2-in-1 pec fly / rear delt machine), history combined. Muscles: posterior deltoid primary; rhomboids, trapezius, infraspinatus secondary. The scan's "rounded shoulders" suggestions and help line now point to it.
  - **Lever Seated Fly** (was Pec Deck Fly) → **Pec Fly**, same machine the other way; muscles unchanged.
  - The dumbbell **Rear delt fly** → **Dumbbell Rear Delt Fly** (programs, cues and the rear-delt suggestions follow), so the plain name is the machine's.
- Old names stay as aliases (search, old backups). "Rear delt fly" in lower case no longer turns "Rear Delt Fly" into the dumbbell exercise (an alias whose lower case equals a kept name is exact-case only).
- Imported Lyfta history is never moved on its own: imported sets named "Rear delt fly" or "Rear Delt Fly" are kept aside and the app asks once whether they were the machine or the dumbbells (or later). Nothing is shown if there are none.

## 0.91d beta · 2026-12-01 · Fix: assisted exercises' records make sense
- Assisted exercises (e.g. Assisted Triceps Dip): the records' big numbers are the **real load** (body weight minus assistance), now with the body weight **of that day** (last weigh-in on or before the session, `bwAt()`), so records no longer move with every new weigh-in. The lines under them say what was typed: "50 kg assistance × 5" (FR "d'assistance"), and Estimated performance explains the real load. Same date-based weight in the History 1RM column, charts and volume. Before: big numbers used today's weight and the sub-lines showed the assistance as if it were the load (Max weight 63.5 kg above "50 kg × 5"). (Serena, 1 Dec)

## 0.91c beta · 2026-12-01 · Fix: records use the weight you type; "Photo saved" goes away
- **Records, max estimates, charts and volume** no longer add the machine weight set in Settings (e.g. Leg Press sled 53 kg, Hip Thrust 20.4 kg): the big number now matches the set shown under it (Leg Press: estimated 1RM 420 → 344 kg for 240 kg × 13, max weight 293 → 240 kg, best set volume 4,095 → 3,300 kg for 220 kg × 15). Session and weekly volumes go down by the same amount on those machines (30 Nov session 20,327 → 17,624 kg). Assisted exercises unchanged (body weight − assistance). Serena's choice: "only the weight I type". Cause: `effW()` added the machine weight on top since the machine-weight setting was added, while the record lines show the typed weight.
- **"Photo saved"** (and "Photo couldn't be saved", "Backup shared / restored / downloaded / cancelled") stayed under the page title until something else replaced it; they now disappear after ~2 s like the other messages. (Serena's screenshots, 30 Nov and 1 Dec)

## 0.91b beta · 2026-12-01 · Fix: two wrong entries in the history
- One-time correction of two sets Serena checked (1 Dec), nothing else changes:
  - **Bulgarian split squat, 12 Oct 2026:** left set typed **777 kg** × 10 → **8 kg** (her best was showing 777 kg).
  - **2 Oct 2026, 68 / 75 / 82 kg × 10:** logged under "Back extension (hyperextension)" but done on the **Lever Back Extension** → moved there. The hyperextension's best is back to 15 kg.
- Records, max estimates and charts follow automatically (they're computed from the history). Imported history is never touched; the Lever Seated Row 90 kg × 8 (both arms together) and walking lunges stay as logged. Runs once (`dataFix1`, flag `_dataFix1`).

## 0.91a beta · 2026-12-01 · Fix: end-of-workout cards show everything
- "Keep it up!" sheet after a workout: on card 2 (Weight lifted / Duration / Total sets + body map) the top ("Weight lifted" and half the number) and the bottom (Front / Back, brand) were cut off. Cause: **0.89u** gave the cards a fixed height sized to the screen and centred the content, cutting what didn't fit. Each card now shrinks its numbers, titles and body map just enough to fit its frame (on any phone, and again if the screen size changes); cards that already fit are unchanged. (Serena's screenshots, 30 Nov and 1 Dec)

## 0.90z beta · 2026-11-30 · Fix: small body map stayed hidden after the grow animation
- Live workout: after tapping the stats box (0.90v), the small body map next to Duration / Volume / Sets could stay invisible. Cause: **0.90v** hid the map's shared, reused picture while it flew; if the page redrew during the flight, a hidden copy was kept. Now only the box around it is hidden during the flight, and a reused map picture is always shown when it's put back. (Serena's screenshot, 30 Nov)

## 0.90y beta · 2026-11-30 · Live stats numbers a bit to the left
- Live workout stats box: Duration / Volume / Sets sit a little further left (left spacer 52 → 20 px), giving the body map on the right more room. (Serena)

## 0.90x beta · 2026-11-30 · Fix: Settings tiles fit the card
- Settings › My body (Sex / Age / Height, Start / Goal / Activity) and My gym › Sport water (Refill / Wait / kcal): the third tile ran past the card's right edge and the middle tile's value was cut. Cause: **0.86j** gave Progress › Stats' sideways tiles a minimum width of 8.6 rem on the class `.ptile`, which the Settings tiles also use, so three tiles no longer fit. The Settings grids now ignore that minimum: three equal tiles inside the card on every phone width. (Serena's screenshots, 30 Nov)

## 0.90w beta · 2026-11-30 · Fix: body maps can't stay blank
- The small body map in the live stats box (and any body map) could stay empty after a while in a session. Cause (since the cached body map, **0.88c**): the map's picture is kept in a small cache that was emptied all at once past 24 pictures; when a box was filled again after that, its picture was gone and nothing was drawn. Now the oldest pictures are dropped one by one, and a missing picture is rebuilt on the spot, identical to the original. (Serena's screenshot, 30 Nov)
- Correction to 0.90u: the map was already blank before 0.90s, so 0.90s's grid wasn't the cause; the flex row it brought back looks the same and stays.

## 0.90v beta · 2026-11-30 · Live stats: body map grows into the stats sheet
- Live workout: tapping the Duration / Volume / Sets box now makes the small body map on its right grow and fly into the big body map of the Live workout stats sheet (~0.4 s): it scales up from the box, its recovery colours fade into the Primary / Secondary colours, and the sheet fades up around it. Instant with reduced motion; the sheet itself is unchanged. (Serena)

## 0.90u beta · 2026-11-30 · Fix: small body map back in the live stats box
- Live workout (list + Focus): the small body map on the right of Duration / Volume / Sets had disappeared on iPhone. Cause: **0.90s** turned that row into a grid to centre the numbers, and Safari didn't draw the map in it (Chrome did). Back to the flex row from before 0.90s, with an equal 52 px space on the left, so the numbers stay centred and the map shows. (Serena's screenshot, 30 Nov)

## 0.90t beta · 2026-11-30 · Fix: rep range tag fits in its box (Focus)
- Focus card: on long exercise names the "8–12 reps" tag was squeezed narrower than its text, so "reps" stuck out of the peach box onto the ⋯ button. Cause: **0.90o** put the tag as a shrinkable item between the name and ⋯. The name and tag now share the space left of ⋯ (tag right after the name, on the next line when the name is long), the tag never shrinks, ⋯ keeps its full size. (Serena's screenshot, 30 Nov)

## 0.90s beta · 2026-11-30 · Live workout stats fit one screen, no kg pill
- Live workout stats sheet: both slides (rings + body map, Sets performed radar) are the same height, sized to the screen (visible height minus the sheet title, dots and Share workout), so everything shows without scrolling; the body map and radar shrink to fit, no empty space under the radar. Resizes with the phone.
- Live workout list: the "kg ⇄" pill next to Rest is gone; switch kg / lb by tapping KG (0.90q) as before.
- Live workout stats box: Duration / Volume / Sets are centred again (the small body map on the right had pushed them left; there's now an equal space on the left).
(Serena)

## 0.90r beta · 2026-11-30 · Live workout stats: cards in a strip
- Live workout stats sheet: the two cards are slightly narrower than the sheet with a small gap, so the edge of the next card peeks at the side and both slide together when you swipe, then the card settles in the middle (one card per swipe), like Lyfta. No edge fade on this strip; the dots follow the card. (Serena)

## 0.90q beta · 2026-11-30 · Tap PREVIOUS, KG or REPS
- Live workout: the PREVIOUS, KG and REPS column titles (and KG / REPS / "Last time" in Focus) open a small sheet:
  - **Previous values:** Any workout (last time you did the exercise, as before) or Same routine (last time in this routine). Saved as a setting; the PREVIOUS column and Focus "Last time" follow it.
  - **Weight:** what to type for this exercise (total with the bar for barbells, one dumbbell, one side, assistance, stack / plates), kg / lb switch for the exercise, and "Machine weight" for machines.
  - **Reps:** the rep range when there is one, how to change it in Edit workout (button), and what RIR means.
  EN + FR. (Serena)

## 0.90p beta · 2026-11-30 · RIR back on the reps box
- Live workout list: the RIR button is back as a small badge at the top right of the reps box (as before 0.90k); no separate RIR column, so KG and REPS are wider again. Rows get a little more space between them so the badge doesn't touch the row above. (Serena)

## 0.90o beta · 2026-11-30 · Rep range tag next to the name
- Live workout (list + Focus): the rep range ("8–12 reps") is now a small coloured tag (soft peach, rounded rectangle, light / dark) right after the exercise name instead of a line of its own; visible even when the card is folded. The "Switch to …" suggestion, when there is one, keeps its own line. (Serena)

## 0.90n beta · 2026-11-29 · Rep range in a frame
- Live workout (list + Focus), "Rep range, set by set": the target sentence is replaced by the range alone in a small frame ("8–12 reps"); the weight and reps to beat are already the grey placeholders in the set rows. The first-time hint (no history yet) and other progression methods keep their sentence; the "Switch to …" suggestion button stays. (Serena)

## 0.90m beta · 2026-11-29 · Fix: Calendar header covers the month again
- Train › History › Calendar (and every sheet with the ‹ / title header): while scrolling, the month's circles showed through a thin strip above the "Calendar" header. Cause: since **0.65** the sticky header stopped 1 rem from the top but the sheet has 1.1 rem of padding, leaving a gap. The header now sticks flush with the sheet's top edge and paints a little upward; header and weekday row use the sheet's own colour (were a shade darker in dark mode). (Serena's screenshot, 29 Nov)
- Restored `sw.js` (offline support), which 0.90l uploaded empty; cache `body-kitchen-v90m`.

## 0.90l beta · 2026-11-29 · Shorter target line
- Live workout / Focus, "Rep range, set by set" target: shorter, e.g. "30 kg, beat 15 reps. Over 12: +2.5 kg, under 8: lighter." (was "Start at 30 kg and beat 15 reps. Over 12 → +2.5 kg next set; under 8 → back down."). Same for left / right sets. EN + FR. (Serena)

## 0.90k beta · 2026-11-29 · Live workout list redesigned
- Live workout (list view): each exercise card starts with a letter label (**A1 / A2** for a superset, **B**, **C**… for single exercises; turns green when all its sets are done) next to the exercise name as the title; under it "2/4 sets" (· "with …" for a superset), tap to fold / unfold. Set table columns **SET · PREVIOUS · KG · REPS · RIR · ✓**: RIR now has its own column (was a small badge on the reps box), timed sets keep **SEC + ▶**; rows and buttons are 44 px taps. Rest timer and kg / lb are pill buttons with line icons, the target line and the exercise note get line icons, "Add set" then Notes at the bottom. Supersets get a thin coloured rail instead of the thick border. Header ⌄ / ⏱ / 📝 are line icons. Focus view shows the same A1 label for supersets. Rest pill, ☰ / Focus switch, ⋯ menus, set types, drag to reorder, PREVIOUS from `prevSetAt`, side targets, positions, drop-set and superset flow all unchanged. EN + FR. (HQ To do 3, part 4: last detail screen)

## 0.90j beta · 2026-11-29 · Exercise page: Male / Female switch, Your best
- Exercise page (About): the exercise name stays the title; a **Your best** row shows your best set and its date (tap → Records); the body drawing gets a **Female / Male** switch (starts on your profile's, the icon swap fades with a light blur, instant with reduced motion; your profile doesn't change) and a Primary / Secondary colour legend above it. Demo / YouTube / weight buttons, muscles lists, How to, alternatives, Edit, the History / Progress / Records tabs and "Add to day" all unchanged. EN + FR. (HQ To do 3, part 3)

## 0.90i beta · 2026-11-29 · Female body map: left serratus fixed
- The female body drawing had one muscle wrongly tagged: the left serratus (side of the ribs) lit up as **biceps** instead of core. Biceps pictures no longer show a red patch on the ribs (and are centred again), the core / Waist picture is red on both sides, and body maps everywhere (Today, Train, Stats, celebration) count it correctly. (Serena, 29 Nov)

## 0.90h beta · 2026-11-29 · Muscle pictures: lighter zoom
- The 0.90g muscle focus is zoomed out to Lyfta's level: more of the body around the muscle (whole upper body for chest / arms, whole hips and legs below), muscles still in the middle of the tile. (Serena: "not that zoomed in")

## 0.90g beta · 2026-11-29 · Muscle pictures focus on the muscle
- Library tiles and exercise thumbnails now zoom on the muscle, like Lyfta: the crop is measured from the highlighted muscles, on the side of the body that shows them best (forearms from the back, neck from the front), sized so both sides fit inside the round tile. Forearms, biceps and triceps are now clearly visible. Male / female drawing still follows the profile. (Serena, 29 Nov)

## 0.90f beta · 2026-11-29 · Library redesign
- Train › Exercise library: search on top, then a **My gym** row (icon, how many items, tap to see / edit your gym as before), then Areas / Equipment / Movements. In Areas, a sideways row of body-area chips (All + each area, edge fades) opens an area right there: the area's name as the title with its count under it, the equipment filter, then **At your gym** first and **Other exercises** after (used exercises first in each). "All" keeps the picture tiles. Select circles are now 44 px taps; rows slide in when you change area. Search, ＋ New exercise, select → add to a day / new routine, Equipment and Movements tiles, My gym edit all unchanged. EN + FR. (HQ To do 3, part 2)

## 0.90e beta · 2026-11-29 · "Recipe added" moment
- Adding a recipe (New recipe form, or ＋ on a Discover recipe) shows a small card above the tab bar: the pencil tick draws in a green circle next to the recipe's name and "Added to My recipes"; it leaves after ~1.7 s (tap to close sooner), then the new recipe's card gives one soft pulse if it's on screen. Editing an existing recipe doesn't show it. Reduced motion: the card just appears and goes, no tick drawing or pulse. EN + FR. (Serena, 29 Nov)

## 0.90d beta · 2026-11-29 · Calendar: selected day redesigned
- Progress › Calendar, the day you pick: names first, numbers second. A quiet list of the day (nutrition score, fast, supplements with what was missed, water, steps, sleep, each with a line icon), then **Meals** (every food name under Breakfast / Lunch / …, kcal small on the right, one Total line with P / C / F), then **Workout** (workout name as the title with its colour dot, time and length under it, exercise names with sets and best set, tap for details, ⋯ menu kept). No emoji tiles or boxes inside cards; rows slide in when you pick another day (not with reduced motion). Edit mode for a workout unchanged. EN + FR. (HQ To do 3, part 1)

## 0.90c beta · 2026-11-29 · Cooking updates Home stock
- Cooking updates Home stock: "✓ Cooked" in Portions to cook, the "cooked" stepper, or "I cooked it" at the end of cook mode takes that many portions' ingredients off Home stock right away (sides still come off when you log them). Logging that meal later doesn't take them off twice; removing the log or lowering "cooked" gives them back. Undo on each cook. EN + FR.

## 0.90b beta · 2026-11-29 · Home stock: clear amounts, one-tap updates
- Home stock rows: one plain amount in the way you buy it ("2 packs", "4 pieces", "½ bottle", "None"), a line under the bars ("1 pack left by Sunday" / "Short ½ pack for this week"), and − / + (one pack or piece per tap) and "Used up" (Undo) on every row. ⚙︎ settings kept. EN + FR.

## 0.90a beta · 2026-11-29 · Home stock: only what matters
- Home stock shows only what matters: "For this week's meals" on top; everything else folds into a searchable "Everything else (n)". "Stop tracking" (in ⚙︎) hides an item into a "Not tracked" list with Put back; adding or buying it brings it back. EN + FR. (Home stock redesign, Serena 29 Nov)

## 0.89z beta · 2026-11-29 · Home stock Restock and Reset
- Home stock: "Restock" (type what you bought next to each item, added to what you have; ＋ Something else opens the picker) and "Reset to zero" (asks first). Undo for 5 s on both. EN + FR. (HQ To do 4)

## 0.89y beta · 2026-11-29 · Home stock Add with the picker
- Home stock: "＋ Add" opens the same picker as the recipe form (Home stock → other ingredients → Open Food Facts; a branded product is matched to its generic item, asks before creating one), then asks the amount. Undo for 5 s. EN + FR. (HQ To do 4)

## 0.89x beta · 2026-11-29 · No low-stock chips or pop-up
- Kitchen: no more "… low · ＋" chips under the week budget, and the "Running low" pop-up no longer opens by itself on Plan & groceries. Items only reach the grocery list when a planned recipe needs them or you add them. (HQ To do 4)

## 0.89w beta · 2026-11-29 · Edit My gym
- Library › My gym: "＋ Add to my gym" (search the library or create a new exercise) and "✎ Edit" (✕ = not at my gym). Hidden items keep their history, lose the 🏋️ badge and search boost, and sit in a "Not at my gym" list with Restore. Undo on every change. Stored in S.core.gymOff / gymAdd; GYM_EX untouched. EN + FR. (HQ To do 0k)

## 0.89v beta · 2026-11-29 · Un-log a planned meal
- Today: tap the ✓ on a planned meal to remove it from today (stock given back); Undo for 5 s. EN + FR. (HQ To do 0j)

## 0.89u beta · 2026-11-29 · Workout summary fits one screen
- After a workout: the summary cards (week streak, weight lifted, comparison, workout list) are sized to the space between the title and the **Share** button, with a smaller flame, number and picture, so the whole sheet fits one screen and Share is always visible without scrolling.

## 0.89t beta · 2026-11-29 · Stretches inside the Focus stretch cards
- Focus mode: the pre / post stretch cards now show the stretches themselves instead of opening a sheet: tick each one, start its timer (▶), switch the stretching **version** when there are two, and edit the list (✎). When all pre-workout stretches are ticked, Focus moves on to the first exercise. The list view still opens the stretches sheet as before.

## 0.89s beta · 2026-11-29 · Refill in Focus mode
- Focus mode: when sport water is on, a small row above the card shows your refills and litres, with **Refilled** (same logging as the list's Sport water box) or the countdown to the next refill.

## 0.89r beta · 2026-11-29 · Habit tiles keep a colour
- Today › Habits: the tiles keep a colour. **Steps** fills with plum once you reach your goal (a faint tint on the way). **Sleep** takes a lighter to stronger violet as hours get closer to 8 h. **Energy** takes a lighter to stronger amber from 1 to 5. Text stays readable on strong colours, light and dark mode; the colour fades in when the value changes (no fade with reduced motion).

## 0.89q beta · 2026-11-29 · Plan next week ahead
- Plan & groceries: a **This week / Next week** switch above the planner (with the dates). Next week can be planned the same way (same days, four meals, recipes, portions) so you can plan at the weekend and shop on Saturday or Sunday.
- The grocery list follows the week you're looking at. For Next week it counts what next week needs minus Home stock, after keeping back what this week's remaining days still need: only what's missing. A short line says the list is for next week. Ticks on each week's list are kept separately.
- Monday: if you planned the new week ahead, it becomes the current week (cooked portions from the last 3 days still carried over) instead of an empty week. An unplanned week starts empty as before.
- Today, the Kitchen week bars and everything outside Plan & groceries always show this week.

## 0.89p beta · 2026-11-29 · Train intro: big body map first
- Train: the first time you open Train on a day with today's planned workout not done yet, the day's body map appears big in the middle with the workout's name under it, over a blurred page, lights up (strongest muscles first, soft glow), then shrinks into its place on the day card while the name moves to the card title. About 1.2 s + 0.45 s; once a day; any tap or scroll skips it. Not on rest days, not during a workout. Reduced motion: no intro.

## 0.89o beta · 2026-11-28 · Today's body map: random little pixels
- Today's workout card: the body map now appears as little pixels popping in at random (slow at first, faster in the middle) until the whole map is there, then it sharpens from a light blur. About 2.4 s in all, once per visit. Reduced motion: shown directly.

## 0.89n beta · 2026-11-28 · Today's body map: pixels, then focus
- Today's workout card: the body map now builds up from big pixels that get finer, then turns into a soft blur that sharpens: about 2.4 s in all, slow on purpose. Once per visit, when it's in view. Reduced motion: shown directly.

## 0.89m beta · 2026-11-28 · Today's body map comes into focus
- Today's workout card: the body map no longer lights up and flashes; it starts out of focus and becomes sharp (once per visit, when it's in view). Train, live workout, Progress and the celebration keep the light-up. Reduced motion: shown directly.

## 0.89l beta · 2026-11-28 · New recipe: ingredients from Home stock and Open Food Facts
- New / Edit recipe: each ingredient and side is a button that opens one picker: **Home stock** first (with what's at home), then other ingredients, then **Open Food Facts** products. The old all-ingredients list and the separate "Add a supermarket product" panel are gone from the form.
- Picking a branded product: AI finds the plain ingredient (organic eggs of any brand → Eggs) and links the product to that Home stock item. If the item isn't in your Home stock yet, the app asks first (name editable); say no and the product stays its own ingredient. The recipe keeps the product's own nutrition values.
- Cooking or planning the recipe uses and updates that Home stock item; the grocery list compares the week's needs with your Home stock by stock item, so only what's missing is bought.
- EN + FR.

## 0.89k beta · 2026-11-28 · Swipe between Focus cards
- Focus mode: swipe the card sideways to go to the previous / next card (pre stretches, exercises, post stretches), with the same transition as ‹ ›. The card follows your finger; past 30 % of the width or a quick flick it moves on, otherwise it springs back; a soft rubber band at the first and last card. Vertical scrolling, typing in the boxes, the set-type tap and the dial work as before. Reduced motion: the card just changes. ‹ › stay.

## 0.89j beta · 2026-11-28 · "You changed this workout"
- On Finish of a saved / scheduled workout whose structure changed (exercises added, not done or swapped, order, number of sets, set types, supersets, progression method; never weights or reps alone), a sheet lists the differences (max 4 + "and N more") and asks: **Match what I did** (the saved workout takes today's structure; targets keep working; Undo bar for 5 s), **Change something** (Edit workout opens prefilled with today's structure; nothing is kept unless you tap Save), **Keep the plan**. Closing the sheet = Keep the plan. The celebration plays after the answer. Past sessions never change. Left / right sets count once; the phase's extra set isn't stored twice. EN + FR. Replaces the old tick-list "Update workout?" sheet.

## 0.89i beta · 2026-11-28 · Body map light-up, measurement animations
- Body map (Today card, Train day card, live stats box, Progress, celebration): when the map comes into view (once per page visit) the muscles light up from neutral to their level, strongest first, with a soft plum light behind them that swells and settles. Logging a set: the muscles it works flash brighter with the same light as they go up a level. Celebration: the trained muscles light up one by one, then the whole map glows once. Nothing with reduced motion.
- Measurements (body, other and custom): list values count up and the sparklines draw in; each measurement page plays its number and chart when opened or when the range changes (3M / 6M / 1Y / All). Same play-once rules as the rest.

## 0.89h beta · 2026-11-28 · Smooth entrance animations
- Fix: entrance animations looked buggy because the finished chart / number / bar was painted first, then snapped back to zero when the animation started. Now everything waiting to play sits on its first frame from the very first paint (numbers at 0, bars and rings empty, charts hidden) and the animation takes over in the same frame. Elements at the very end of a page that can't get fully in view play after being on screen a moment. Reduced motion: unchanged (no animation, final values shown).

## 0.89g beta · 2026-11-28 · Recipe cards, name first
- Kitchen › My recipes and Discover carousels, the Discover list and See all: the recipe name is now the card's title (top, biggest text, two lines max, never cut mid-word: whole words drop, then "…"; full name on long-press / screen readers). Under it one quiet line: kcal (or protein if calories are hidden) and the time. Macro bar + P / C / F grams at the bottom. No empty block in the middle; cards in a row share their height. "In my recipes" ✓ sits in the corner. The Discover list loses its big emoji tiles for the same card.

## 0.89f beta · 2026-11-28 · Animations once per page, slower
- Entrance animations play once per page visit (opening a page, or a new week / month in Stats), the first time each chart or number is well in view while you scroll down. Scrolling back up doesn't replay them, nor does coming back to the app. About 2.2× slower than in-page motion.

## 0.89e beta · 2026-11-28 · Animations wait until you're looking
- Replayed entrances now start only when the chart or number is well in view (most of it on screen, above the tab bar and the workout banner), after a short beat, and run about 1.7× slower than in-page motion. Charts stay empty until then, so you never see them finished first. They re-arm once fully off screen. Reduced motion: none, charts shown directly.

## 0.89d beta · 2026-11-28 · Animations replay when they come on screen
- Charts, big numbers, rings and fill bars now animate every time they appear: when you open a page, switch week or month (Stats included), scroll back to them, or come back to the app. Repaints of the same page (logging, ticking a set) don't replay; changed values still count from old to new. Reduced motion: none.

## 0.89c beta · 2026-11-28
- Fix: in Focus mode the workout progress bar ran behind the ⌄ / timer / List / ⋯ / Finish buttons (header spacing was cut in 0.89a). The bar now sits under the buttons with space before the stats box
- Fix: a double tap anywhere no longer zooms the page on iPhone (`touch-action: manipulation` everywhere; pinch zoom still works; drag handles, dials and swipe rows keep their own settings)

## 0.89b — Focus: tap a set number for its type
- Focus mode: one tap on a set number selects that set and opens its set type sheet (the long press was too slow). The sheet grows from the number.

## 0.89a — Focus mode on one screen, do a workout again
- Focus mode now fits one fixed screen: header, compact stats + body map, "Exercise x / n", and one card. Only the card scrolls inside if it's taller than the screen.
- Pre-workout stretches are the first card and post-workout stretches the card after the last exercise (diamond dots in the progress dots). Focus opens on the pre-workout card until you start.
- Card to card: the old card turns away and the new one swings in with a short motion trail (480 ms, interruptible). Reduced motion: instant.
- History ⋯: "Do this workout again" starts the same exercises, order, set types and supersets, with last time's numbers as targets.
- Strength level: the info sheet now lists every rated lift of the session (the card shows the best one).
- Fixes: water − back in its corner; no weekday prefix in workout titles ("Upper B"); 🔒 → line icon; no dot chain under the live stats; focus buttons use the button radius.

## 0.88h beta · 2026-11-27
W7 · text & button shape (Serena's answers to the W4 slop check). EN + FR, nothing else changes.
- Today: the "Good morning" line is gone (date line and Today title stay).
- Emoji inside sentences, labels and settings rows become line icons (Phase plan, Rest day, Arrange Today, Settings rows and options, Crous, stretches…); emoji people pick themselves (supplements, recipe emoji, occasions) stay. Inside dropdown options the emoji is simply dropped.
- Meta lines: no more chains of " · ". Any line with two or more dots gets spacing instead (e.g. "21 y  177 cm  113.4 kg  target 2165 kcal", "P 164  F 63  C 236 g", recipe macros). Today's workout card: title = the workout ("Upper B (…)"), meta "Day O · 7 exercises". Phase plan note: one fact per line. A single dot between two bits stays.
- Exclamation marks kept (Serena's choice).
- Buttons by size: big buttons (Start, Complete set, sheet actions, Shopping mode) are rounded rectangles concentric with their card (`--r-btn` = card radius − 4 px); small buttons, chips, filters and the segmented thumb are pills.

## 0.88f beta · 2026-11-27
W6 · Kitchen & Progress moments (`claude/bk-craft-rules.md`, Serena's OK), existing data only, checked with charles-ux-animation + charles-polish.
- Kitchen › Plan the week: a calm "Week" bar shows how much of 7 × the daily calorie target the planned meals cover (portion + sides), with a thin Protein bar under it against 7 × the daily protein. Planning a meal grows the bars from where they were and draws the pencil tick on the slot; removing it shrinks them back. Crous / eating out count as not planned. Over 100 % uses the "over" colour, never red. Cook days use the line icon instead of 🍳.
- Progress › Stats opens on the real body map coloured by this week's sets per muscle (Mon → today; helper muscles count half), same `--bm0…4` scale as W3, legend with the numbers (0 · 1–3 · 4–6 · 7–10 · 11+), male / female from the profile. Tap a muscle: its sets this week vs last week and the exercises that hit it. The tiles and chips follow unchanged. Muscles fill in once the first time it's shown; instant with reduced motion.

## 0.88e beta · 2026-11-27
W5 · ＋ menu + weight dial (`claude/bk-craft-rules.md`, Serena's OK), checked with charles-ux-animation + charles-polish.
- ＋ shows only what the screen doesn't already have: one list of actions (`fabActs()`), each knows the button that would make it redundant (Log food / Describe / water / weight / Start or Resume workout / fasting card), checked against what's rendered and not folded away, so a card hidden with Arrange Today brings its action back. One action left = ＋ runs it; none = ＋ hidden. Photo and "I drank yesterday" always stay.
- Ruler dial (`dialHTML`, `askDial`) for Today's weight, the goal weight and setup age / height / weight / goal weight: big number with its unit under it, ruler with ticks and labels every 5, one plum needle, faded ends. Drag anywhere across it, flick for inertia, snaps to 0.1 kg / 1 cm / 1 year, rubber band past the ends; only the changed digit rolls (up or down); soft tick + light vibration per step. `role="slider"` with value text, arrows ±1 step, Page Up / Down ±1 kg or ±10, Home / End, tap the number (or Enter) to type it. Reduced motion: no inertia or digit roll. Setup: untouched dials stay grey and count as empty (Next shakes them); goal weight follows the suggestion until touched. Saves exactly like before.

## 0.88d beta · 2026-11-27
W4 · craft details (`claude/bk-craft-rules.md`), checked with charles-ux-animation + charles-polish. No logic or text changes.
- Motion: sheets enter from scale .97 + fade; a sheet opened from a small button (⋯, ＋, ⓘ…) grows from that button at .95 and closes back into it; exits 20 % shorter (208 ms). Directional slides: Today day change, Kitchen plan day, Train week strip, calendar month, setup steps (Focus already). Rows stagger 30 ms when a list first appears (meals, exercises, groceries; max 8). Every `<details>` (More today, ⓘ details) opens and closes smoothly. Arrange Today drag: rubber band past the ends, spring back on release, no tween while held. No transitions during a theme switch.
- Errors: a short shake + calm error colour on an empty quantity / unknown food (Log food) and on missing age / height / weight in setup, only when you press the button. Never for calories.
- Typography: curly quotes and apostrophes in EN + FR (« » with narrow no-break spaces), applied after translation; card titles and exercise names max 2 lines; hyphenation on narrow text; tabular numbers; trimmed text box on chips / segments where supported. Selected tabs and segments don't change weight, so nothing shifts.
- Audit leftovers (HQ): notes lose the coloured side stripe and get a small line icon in their colour; phase tile on a neutral surface with the phase colour on the icon; segmented controls on a neutral track with a raised thumb (plum only for the focus ring); selected chips are a soft plum tint with plum text; last emoji used as icons → line icons (note pins, library search, "Edit in" settings).

## 0.88c beta · 2026-11-27
Woah pass W3, "your body is the dashboard". Uses the existing recovery data and the real male / female drawings; no new numbers or text.
- Today's workout card (planned or in progress) and the Train day card show the small body map: muscles trained in the last days glow plum and cool to neutral as they recover (5 steps from `recovery()`), today's workout muscles outlined. Male / female follows the profile; dark mode has its own lighter steps.
- Live workout: the stats box shows the same map; logging a set lights its primary muscles one step up, with a short colour fade on the muscles that changed.
- Finish: "Workout logged!" now ends on the body map lighting the muscles just trained (primary first, then helpers), then the summary as before (overlay 2.9 s instead of 2.2 s).
- Helpers: `bmGroups`, `bmSVG` (cached by content), `bmHTML` (placeholder filled after render with a reused SVG node, so re-renders stay as fast as before), `bmAfter`. Reduced motion: same colours, no movement. The Muscle recovery list is unchanged, so colour is never the only signal.
- Also: the in-progress workout card uses the line icon instead of 🏋️.

## 0.88b beta · 2026-11-27
Woah pass W2 (motion & feel), following charles-ux-animation within the UI standards. No logic changes; everything is instant with reduced motion.
- Shared helpers for later screens: tokens `--e-out / --e-io / --e-in`, `--t-press 120 / micro 180 / std 260 / large 380 ms` (JS `MT`, `EZ`, `RM()`), `countUp(el,from,to)`, `growFrom(el,ratio)`, `tickDraw(x,y)` / `tickHere()`, `drawIn(el)`.
- Signature pencil tick (the celebration's stroke, 250 ms, where you tapped) on every log: food / meal / saved meal / Crous, water, supplement, coffee, steps / sleep / energy, set done, grocery tick.
- Numbers count from the old value to the new one (kcal left, week eaten, nutrition rings, water) in 400 ms after a log, and from 0 when the app opens; rings and the week bar grow from their old value.
- Press: buttons, chips, cards and sheet rows scale to 0.97 (120 ms).
- Tab change: short fade + 8 px rise (180 ms). Sheets slide up and slide down when closed; a sheet opened from a card (recipe, tile, row) grows out of that card. Repainting an open sheet doesn't replay. Focus mode slides from the side of the next / previous exercise. Calendar month fades in week by week when the month changes. Progress charts and week bars draw in once when they come into view.
- Kept the two pulses: both mark a running timer (stretch countdown end, cooking timer ringing). Week bar track made visible without the old box.

## 0.88a beta · 2026-11-27
Woah pass W1 (subtract + line icons), no logic changes, every feature and text kept.
- One line-icon set (inline SVG, `ic(name)`, `currentColor`): tab bar (Today = sun), Settings button, quick-log (food / water / weight), Log food card + sheet tabs, habit tiles, challenges / recovery / tip, Crous line, meal times, Plan my week, cardio (Today card, kcal card, Train strip), Statistics button, Training chart chips, phase tile. Every sheet / Settings row icon that was an emoji becomes a line icon automatically (`EMO_IC` + `iconizeAll`). Emoji people pick themselves (supplements, notes, occasions) stay.
- Phase pill ("Fat loss") removed from the tab headers, now next to Settings › Goals. Train phase line in sentence case.
- Recipe cards: no emoji tile; the card shows the recipe's own data (kcal or protein, time, a P / C / F split bar). Cuisine chips are text only.
- Cut: Week box in the kcal card, the Sets / Duration / Exercises box (plain row, no dividers), the box around meal groups, boxed buttons in the Log food card, dotted underlines on exercise names, the "Your program is ready" side stripe, the extra shadow on bordered surfaces. Sheet / Settings icon circles neutral (plum kept for main actions and selection). Titles and big numbers at weight 700.
- Polish: bigger hit areas on the habit-tile buttons, energy buttons, water − and meal-time pills.

## 0.87e beta · 2026-11-27
- Supplements: the tiles are centred in their card (up to 4 per row, same size), instead of sitting on the left.

## 0.87d beta · 2026-11-27
- Supplements back to tiles (as before 0.87c), smaller: 4 per row.
- Water − button in the quick-log card fixed: it stretched over the whole cell; now a small round − in the corner.
- Crous counter moved inside the Log food card, under the five buttons: "🍽 Crous" on the left, this week and this month on the right.

## 0.87c beta · 2026-11-27
- More today part 2. Log food is now a sheet: Today shows a small card with Search / Describe / Barcode / Saved meals / Crous; each opens the sheet on that tab (meal, "Eaten at" time, tabs, and a running total for the chosen meal). The ＋ menu's Log food / Describe open the same sheet. Adding stays in the sheet so you can log several foods in a row.
- Habits are four tiles: Steps (📲 sync), Sleep (☀️ check-in), Energy 1–5 as buttons, Coffee −/+ (moved from Supplements). Water left Habits: it's in the quick-log card, with a small − to undo 250 ml.
- Supplements are tick-off chips. Challenges and Muscle recovery are compact tiles side by side; tap for the full view (challenges sheet / recovery sheet).
- Tip of the day is one line with ↻ and × (hides it for today). Crous counter is one line.
- "Arrange Today" opens the More today page: each section with a drag handle ⠿ (arrow keys work too), a one-line summary, ◇/◆ pin and a show tick-box. The ＋ menu is titled "A little check-in".

## 0.87b beta · 2026-11-26
- Today › meals: foods logged together (a described meal, a saved meal, or a "Save as…" meal) are now grouped in a tinted block with one "🕐 time · Edit" for the whole group.
- Each meal card has a "🕐 time · Edit" pill: one sheet changes the meal (Breakfast/Lunch/Dinner/Snack) and the time for every food at once, with tick-boxes to leave some out and "Keep them together as one meal" to group foods you logged one by one.
- Describe your meal sheet (Kitchen and Today) now has an "Eaten at" time field; it starts at the current time each time you open it.
- Meal rows: the amount moved to the small line (e.g. "80 g · P 18 · C 0 · F 1"), so names no longer get cut. Times show once per meal when all foods share it.

## 0.87a beta · 2026-11-26

More today redesign, part 1 (Serena: no Figma screen for it, so in the style of the rest of the app; her asks on the nutrition score and the weekly budget).

- **Weekly budget, more visible:** in the calories card the week now has its own tinted block: "Week ⓘ  3,140 / 15,697 kcal", a progress bar, and "12,558 kcal left · 4 days left" (apricot when over). Replaces the small grey "Week x / y" line; the ⓘ explanation is unchanged.
- **Nutrition score as rings:** a big ring for **Today** and one for **This week** (average of the days logged since Monday), then four small rings for the **week's average macros per day** (Protein, Carbs, Fat, Fibre vs your daily targets; today's macros stay in the calories card). The five score bars are kept under "Details"; the tip stays below.
- **Meals as cards:** each meal is a card with "Lunch 418 kcal · 13 g protein" + Save as…; each food is one row: name and amount, then "P · C · F · time" in small text, kcal on the right, ★ and ×. Tap the name to edit, as before. Replaces the 5-column tables where names wrapped.
- Next (part 2): Log food as a sheet, habits as tiles, supplements / challenges / recovery as compact tiles, More today arrange page as drawn.
- Tested: rings with and without food, weekly bar, meal rows (edit / ★ / ×), every screen on a copy of Serena's real data, all earlier tests.

## 0.86k beta · 2026-11-26

Kitchen › "✨ Describe your meal" opens in place (Serena: it jumped to Log food on Today).

- It now opens a sheet over Kitchen with the meal choice (Breakfast / Lunch / Dinner / Snack), the text box, Estimate, 📷 Photo and Close. Estimated items are checked and added to today's log as before; the sheet closes after adding and you stay in Kitchen. The ＋ menu's Describe still opens it inside Log food on Today.
- Tested: open from Kitchen, meal switch, estimate, add (2 items logged to the chosen meal), sheet closes, stays on Kitchen; ＋ menu path unchanged; all earlier tests.

## 0.86j beta · 2026-11-26

Redesign, tab 4 of 4: **Progress › Stats** (A's tiles row + B's chips).

- **Tiles row:** the This week stats (Food logged, Avg calories, Avg protein, Avg steps, Avg sleep, Avg energy, Nutrition score, Supplements, Fasts when used, Workouts, Weight change) are now one card each in a sideways row with edge fades, instead of one big grid. 📊 Statistics › stays next to the title.
- **Chips Overview / Nutrition / Training / Body** (FR Aperçu / Nutrition / Entraînement / Corps, remembered) filter the sections below: Nutrition = week calorie bars, Weekly check-in, Supplements & medication; Training = Phase; Body = My body & profile, Weekly check-in, Body composition, measurements, photos, Health. Overview shows everything as before.
- The week calorie bars are their own card under the chips.
- Calendar unchanged (it already has the month grid, markers and ⓘ Legend); its selected-day panel comes with the detail screens.
- Tested: tiles, every chip's sections, every screen on a copy of Serena's real data, all earlier tests.

## 0.86i beta · 2026-11-26

Focus mode: pre- and post-workout stretches (Serena).

- Focus now shows the same 🧘🏾‍♀️ Pre-workout stretches row (done / total · minutes) above "Exercise x / y" and the Post-workout stretches row under the card, like the list view. Tapping opens the stretch player as before.
- Tested: rows present with the right counts in Focus, all earlier tests.

## 0.86h beta · 2026-11-26

History correction (Serena): her Lever Seated Hip Abduction sets before 26 Oct were position sets saved as normal sets.

- Runs once on start (`poFix1`, flag `_poFix1` with the count): every normal working set of that exercise dated before 26 Oct 2026 with **30 reps becomes 10 + 10 + 10** (3 positions) and with **20 reps becomes 10 + 10** (2 positions). Warm-ups, drop sets, partials and other rep counts (e.g. 70 kg × 24 on 21 Jan, 70 kg × 10 on 5 Oct) are untouched. On her data: 65 sets.
- Volume and total reps for the exercise are unchanged (147,079 kg, 1,942 reps): positions are still added up for volume. The strength estimate now reads each position's 10 reps, so the 1-rep-max chart climbs steadily: ~93 kg (70 kg) through May → 141 kg (105.5 kg, Oct) → 184 kg (138 kg, Nov) instead of jumping to 140 / 176.
- Tested on a copy of Serena's real data: conversion per session checked, volume and reps identical, every screen without errors, all earlier tests.

## 0.86g beta · 2026-11-26

Position sets (PO) fixes from Serena's screenshot (Lever Seated Hip Abduction in Focus).

- **Wrong weight suggestion:** the strength maths added the reps of all positions together (10 forward + 10 back counted as one set of 20), so the estimated max was inflated (230 kg instead of 184 kg) and the heavy day suggested 196.5 kg. Position sets now count the reps of one position (the average) for the estimated max, progression and records; sets and volume are unchanged. Same suggestion now: 157 kg × 5 per position.
- **Choosing positions in Focus:** the PO row (forward / upright / back chips, same as the list view) now shows on the Focus card under the target line, and each reps box has its position name under it.
- Tested: the same exercise and history before / after (196.5 → 157 kg, "Last: 138×10"), Focus card, every screen on a copy of Serena's real data (sets / reps / volume identical), all earlier tests.

## 0.86f beta · 2026-11-26

Focus mode fixes (Serena).

- **Rest timer in view:** in Focus the rest timer (−15 / time / +15 / Skip) now sits right under "Exercise x / y", above the exercise card, and stays pinned under the top bar while you scroll. It is still there when Focus moves you on to the next exercise after the last set, or when you switch with ‹ ›. Before, it floated at the bottom of the screen and was easy to miss after the jump to a new exercise. List mode is unchanged.
- **Long-press a set to change its type:** in Focus, hold a set button (W, 1, 2, …) for about half a second to open the Set type sheet (normal, warm-up, failure, drop set, sides), the same one as in the list. A short tap still selects the set.
- Tested: rest across the last set and the move to the next exercise, long-press vs tap, every screen on a copy of Serena's real data, all earlier tests.

## 0.86e beta · 2026-11-26

Fixes from Serena's screenshots (sheet headers, calendar, back-to-top button).

- **Sheet headers** (session detail, Calendar, recipe, recovery, edit workout, photos…): the ‹ / title / ••• bar was laid out as a 7-column grid because the week calorie bars (0.81a) reused its class name `wkbar`. ••• sat in the middle over the name and the 🔥 streak pill covered "Calendar". The week bars now use `wkbars`; headers are back to ‹ left, title centred, button right.
- **Calendar:** nothing shows any more in the gap between the header and the M T W … row while scrolling.
- **↑ back-to-top button** no longer floats over sheets (it covered calendar days). In a sheet, tap its title to jump back to the top; on the main screens the button works as before.
- Tested: session sheet and Calendar layout measured at iPhone size, scroll header, every screen on a copy of Serena's real data, all earlier tests.

## 0.86d beta · 2026-11-26

Redesign, tab 3 of 4: **Train** (main screen; Library, exercise page and live workout come with the detail screens).

- Plan & log / Library / History / Progress is a segmented control (same four views).
- **Phase card** (A): small line "FAT LOSS · WEEK 9" (phase from the header pill, week counted from the phase start), then Your week ⓘ and Program as before.
- **Week strip** (B): each day shows letter, date and its workout letter in its colour (✓ when done, Rest otherwise); today has a plum outline, the selected day is tinted. Tap selects the day's workout and long-press still drags it to another day. The cardio line (＋🏃 / 🏃 minutes) stays right under it.
- Deload note, the day's workout card (sets / duration / exercises, full exercise list, Pre / Post stretches, Start / Resume) unchanged.
- **Up next** row (next planned workout this week and its weekday; tap shows it in the card) and **Find an exercise** row (opens Library, shows the exercise count) before the Workouts list. New labels: "Up next" / "À suivre", "Find an exercise" / "Trouver un exercice" (asked for in the spec).
- Tested: segmented views, phase line, strip tap, cardio cells, both rows; every screen on a copy of Serena's real data; all earlier tests.

## 0.86c beta · 2026-11-26

Kitchen follow-up (Serena): no ingredients list, Open Food Facts in the recipe form, receipts filed by shop.

- **My ingredients removed from Kitchen.** Home stock is the pantry; its bars still move when you plan meals. The ingredient data stays (recipes, prices and stock use it); the list, its search and "＋ New ingredient" are no longer shown.
- **New recipe:** the Open Food Facts search / 📷 barcode scan now sits inside the recipe form, under "+ Ingredient". A product you pick is added to the recipe. The separate "Add a supermarket product" box below the recipes is gone (Log food keeps its own barcode search).
- **Receipts:** the receipt sheet shows your shops as chips under "Shop" (the one read on the receipt is preselected; you can still type a new one). Every ticked item is now filed under that shop, even if it was filed under another one before, so the grocery list's shop groups follow where you last bought each thing.
- Shops note updated (EN + FR) so it no longer points to My ingredients.
- Tested: Kitchen page, recipe form + product search, receipt shop chips and filing; every screen on a copy of Serena's real data; all earlier tests.

## 0.86b beta · 2026-11-26

Redesign, tab 2 of 4: **Kitchen** (`claude/bk-redesign-spec.md`). Every feature kept, no new text.

**Recipes** is now one page instead of the Discover / My recipes chips:
- "✨ Describe your meal" row on top (opens the describe box on Today, as the ＋ menu does).
- Meal and cuisine filter chips, applied to both rows below and to the full list.
- **My recipes** as a sideways carousel (newest first, 12 cards, edge fade): picture, kcal · time, and P · C · F. "See all (n)" opens the full list with search and the same filters; ••• keeps Import / Export.
- **Discover** as a second carousel (best matches first); "See all (n)" opens the full Discover page as before (search, grid), with "‹ Recipes" to come back.
- Plan my week (with ⓘ and the week preview), New recipe, My ingredients, shops and Open Food Facts follow below, unchanged.

**Plan & groceries:**
- Plan the week is a 7-day strip (date, a dot per planned meal, 🍳 on your cook days from Meal prep) and the chosen day's Breakfast / Lunch / Dinner / Snack below, each with the same picker as before (★ suggestions, Crous, ＋ Add recipes…). Opens on today when the plan is this week's.
- Portions to cook, Meal prep, Crous, grocery list (by shop with totals when you have more than one shop, then by aisle), Home stock and Leftovers unchanged.

Tested: carousels, filters, See all list + filters, Discover page and back, Plan my week, recipe sheet, planner day switch + slot change, describe row; every screen on a copy of Serena's real data; all earlier tests.

## 0.86a beta · 2026-11-26

Redesign, tab 1 of 4: **Today** (`claude/bk-redesign-spec.md`: B · Daily journal with A's quick-log row). Every feature kept, no new text.

- **Date line** above the title ("Thursday 26 November ▾", in the app language) replaces the date field. Tapping it opens the date picker; on another day a "Today" chip brings you back.
- **Week strip** (M T W … with the date, today filled in plum): the daily budget week. Each day has a small bar for what you ate vs your target (same colours as before) and opens that day when tapped. It replaces the bars that were inside the calories card; the week message stays in the card.
- **Quick-log card:** Log food · +250 ml · Weight in one card with dividers, taller tap areas.
- **This week's planned meals** for the day show as rows under it (breakfast, lunch, dinner, snack); tap ＋ logs the meal, logged ones show ✓. The Log food section keeps its planned / modify / another meal options.
- **Workout card** (B's "Next up" layout): label, session name, exercise count, full-width ▶ Start. Same for cardio, Resume, ✓ Done and 🌿 Rest day.
- More today, Arrange and 📌 pins unchanged. Taps ≥ 44 px, reduced motion respected, light + dark checked.
- Tested: date line, strip, Today chip, picker, FR labels; every screen on a copy of Serena's real data; all earlier tests.

## 0.85b beta · 2026-11-26

Upper and lower chest shown as two muscles (HQ decision 25 Nov, step 2 after the data in 0.85a).

- **Muscles:** `pectoralis_major` is replaced by `pec_clavicular` "Upper chest" / `pec_sternal` "Lower chest" (FR "Haut / Bas des pectoraux"), both in the Chest group. Exercises that only say "pectoralis_major" (not reviewed yet, your own older exercises, old backups) count as both (`expandM`).
- **Body maps** (exercise page, Stats, workout summary, editor, body-sculpting areas): each pec is split at a line into an upper and a lower part, each coloured on its own. Done at start-up by clipping the existing shapes (`splitPec`), no new artwork.
- **Exercise page:** muscle lists name Upper chest / Lower chest (never collapsed into "Chest"); the "target:" line names the head the exercise mainly works.
- **Muscle recovery:** Push now has Upper chest and Lower chest rows, each with its own %, detail sheet and soreness buttons (today's "Chest" soreness applies to both). An incline press now tires the upper chest more than the lower. The overall % can move by about 1 point because chest counts as two rows.
- **Stats:** sets per muscle count the two heads separately; the radar and target zones stay per group (Chest).
- Edit an exercise: the Chest chips are Upper chest / Lower chest.
- No data migration. Tested: every screen on a copy of Serena's real data (no errors, totals unchanged), recovery with an incline press vs a bench press, all earlier tests.

## 0.85a beta · 2026-11-26

Exercise review part 1 (`claude/bk-review-apply-1.md`, Chest + Biceps + her gym, not Triceps) and **stable exercise IDs**. Biggest data migration so far.

**What changes for Serena**
- 25 renames and 13 duplicate merges from the review: one name per exercise everywhere (history, plan, last week's plan, workout in progress, starting weights, rest times, weight steps, dumbbell counts, her own exercises). Old names still find the exercise in search.
- 137 reviewed exercises get her reviewed muscles, machine / equipment / handle, notes; the exercise page shows them with "At your gym" / "Not at your gym". The 15 ✕ exercises stay in the library but are never offered as swaps.
- Library grouped by the 14 areas (toggle "Areas" / "Zones").
- Reverse-Grip Biceps Curl is not merged (the library one is a barbell wrist curl).

**Safety**
- Before the one-time migration the app saves the untouched data to IndexedDB (`backup-pre-0.85a`); Settings › Data › "Backup from before 0.85a" downloads it.
- Runs once (flag `_exCat`, catalog `EXCAT_V=1`); what it changed is logged in `_exMig`. Importing an old backup goes through the same migration. Cloud loads too.
- When two names are merged and the same session (same `sid`) exists under both, sets are joined; an exact duplicate copy is kept once.

**Tested** on a copy of Serena's real backup (26 Nov): 16 renames / merges, 65 sessions kept, sets / reps / volume unchanged except one double-imported session (1 Aug 2025, Lever Shoulder Press 2 × 10 @ 60 kg, stored under two names) now counted once; pre-migration backup identical to the original key by key; second start changes nothing; old backup imports; every screen renders without errors. Same checks on a synthetic tricky backup (trailing spaces, case-only duplicates, conflicting rest times).

**Architecture (for every chat)**
- Built-ins get `x-<slug>` IDs, her own exercises `u-<slug>-<time>`; registry `S.core.exIds`; plan and live entries carry `.id`. Data stays keyed by the readable label, so older versions can still read it.
- `EX_ALIAS` (old → new) + `canonEx()`; `exResolve()` re-keys on every load and every `save("core")`.
- **Never edit a library label in place:** add old → new to `EX_ALIAS` and bump `EXCAT_V`.
- Chest heads stored as `pec_clavicular` / `pec_sternal` on reviewed exercises, rolled up to `pectoralis_major` by `musRoll` (nothing visible changes yet); `musclesRaw()` returns the heads. Her own muscle edits after 0.85a (`customEx[n].at`) win over the review.
- 14 areas via `exArea()`; `atGym()` uses `GYM_GEAR`.

## 0.84d beta · 2026-11-26

Spacing fix (Serena): in a live workout, the progress bar under Focus / Finish sat right on top of the Duration · Volume · Sets card.

- The bar now has the same gap above and below it (`--sp-3`): `.liveprog` sits at `bottom: var(--sp-3)` and the sticky header's bottom padding is `calc(var(--sp-3) * 2 + 4px)`. No logic changes.

## 0.84c beta · 2026-11-26

Rest timer after the last set (Serena's answer to the 0.84b question).

- When you log the last set of the workout, the rest timer is now a 1-minute **cool-off** instead of a full rest, labelled "Cool-off · then stretch". When it ends, the alert says "Cool-off done · Time to stretch" instead of pointing to a next set.
- "Last set" means every set of every exercise is done. Stretching and mobility exercises don't count, so the cool-off starts before your stretches.
- If you add an exercise after that, a running cool-off turns back into a normal rest (same time left), and the cool-off moves to the last set of the new exercise.
- `COOL_SEC=60`; the rest entry carries `cool:true`.

## 0.84b beta · 2026-11-25

Design pass: fades on sideways-scrolling strips (Serena's UI rule 6, missed in 0.83a).

- Every strip you can swipe sideways now fades softly at the edge where there is more to see, instead of cutting the last item off:
  - chip rows (meal types, cuisines, phases…)
  - recipe carousels
  - the workout summary cards
  - Stats cards
  - photo strips
  - wide tables
- The fade is a CSS mask (`min(12 %, 2.5 rem)` wide), so it never blocks taps, scrolling or selecting.
- The fade disappears on an edge when that edge is reached: only the right edge fades at the start, both in the middle, only the left at the end. Strips that fit on screen get no fade. It adjusts as you scroll, rotate the phone or images load. With reduced motion on, it appears and disappears without the transition.
- How it works: one helper (`hfadeUpd`) watches `.scroll`, `.hscroll`, `.sumcar`, `.statscroll` and `.phstrip` after every screen update. A new strip only needs one of those classes. No logic changes.

## 0.84a beta · 2026-11-25

Design pass, rule 5 (Train step): Focus mode in the live workout, and a small celebration when a workout is saved.

- **◎ Focus** button in the live workout header (next to ⏱). It shows one exercise at a time:
  - "Exercise 2 / 5" with ‹ › and progress dots. A superset counts as one step, with all its exercises shown together.
  - Set chips: ✓ for done sets, the current set outlined, ＋ to add a set. Tap a chip to edit that set.
  - The current set is big: last time, today's target 🎯, large KG / REPS (or SEC) boxes in the big-number font, and a large **✓ Complete set** button. RIR and the ▶ hold timer work as in the list.
  - Rest time ⏱ (opens the rest settings). The rest pill appears as usual.
  - When the last set of an exercise is completed, it moves to the next unfinished exercise. After the last one: **Finish workout**.
  - "☰ Show the full list" (or ☰ List in the header) goes back to the list. The choice is remembered (`prefs().liveFocus`). The list stays the default.
- **Workout logged!** After saving a workout, a checkmark draws itself with "Consistency beats perfection" for about 2 s, then the usual summary. Tap to close it early. Phones that can vibrate do a short pattern; iPhone shows the animation only. With reduced motion on, the checkmark appears without animating.
- The ▶ hold countdown now uses the rest timer's 3-2-1 `tick()` sound instead of its own tones (vibration kept).
- Same set logic as the list: Focus calls the same functions (`toggleSetDone`, `setFld`, `addLiveSet`, `restSheet`), and the set inputs come from one shared helper (`liveInputsHTML`).

## 0.83e beta · 2026-11-25

HQ's answer to the two leftovers from the 0.83d text review.

- **Every "Me" pointer updated** (EN and FR). Since 0.83b, "Me" is Progress › Stats, so these now point to:
  - Progress › Stats › Setup
  - Progress › Stats › Body composition
  - Progress › Stats › Health (for the doctor's targets)
  - Progress › Stats › Supplements & medication
  - Settings › AI (API key messages)
  - Settings › My body (age, height and weight)
  - The back button on the scan and phase-plan pages now says "‹ Stats".
- **Logic change: in build phase, +1 set follows your target zones.** An exercise gets one extra set when its primary muscles are under a zone picked in Settings › About you › Target zones:
  - belly → abs
  - arms → biceps, triceps, forearms
  - glutes / hips → glutes
  - chest → chest
  - legs → quads, hamstrings, adductors, calves
  - back → back, traps, lower back
  - shoulders → shoulders

  No zones picked = no extra sets. Not during a mini-cut. Maintain keeps one set fewer; other phases are unchanged. Cardio stays 1 set. The old `glute` flag on exercises is no longer used for sets. The app's earlier "+1 on glute work" had already stopped adding sets; only the sentence was left, and it was removed in 0.83d.

## 0.83d beta · 2026-11-25

Text review applied: Serena's 30 decisions (`claude/bk-text-review-decisions.md`, bk-045 → bk-074). Shorter texts everywhere, details moved into small ⓘ buttons. FR labels added for every changed text. No logic changes.

- **Setup:**
  - Removed "About 2 minutes." and "You can change it later in Settings."
  - Shorter labels: "Gain weight", "Up to 3, in order", "Injuries or pain to avoid", "Batch cooking?", "Hide calorie numbers? ⓘ", "Habits to work on (optional)" (same in Settings › Personal details), "Does any of this apply?", "Medication that can cause weight gain ⓘ", "Finish sets your targets. Your logs stay."
  - Brackets cut on the Goal step options: Legs, Middle back, Back width, Back, Triceps, Arms, Gentle.
  - "Plan phases in a row? ⓘ" (the example is in the ⓘ).
- **Today:**
  - "Good morning".
  - "kcal left today" with "Week 3,572 / 12,501 ⓘ". The ⓘ holds today's share, eaten, what's left of the week, days left, unlogged days and the week-bar legend.
  - The empty Supplements card is hidden.
  - "What's new" shows a single line, once, on Today only.
- **Train:** program header "4 × 60 min a week"; footnote "Tap an exercise for its muscles · swap any later" (the outdated "+1 on glute work" is gone).
- **Progress › Stats:** week-bar legend removed; "Weigh in 3 mornings a week"; VisBody upload line removed; "Same light & pose: front, side, back".
- **Settings:**
  - Pace: "−446 kcal / day" (the goal date is kept).
  - App mode: an ⓘ ("Hidden parts keep their data").
  - Nutrition: "A big day is balanced over the week. Protein stays daily. ⓘ" (the 70–130 % rule is in the ⓘ).
- **Fixes:**
  - The empty-supplements text in the morning check-in now points to Progress › Stats › Supplements & medication (it said "Me").
  - "Back width" is now translated in FR.
- New helpers: `ib(en, fr)` draws a small ⓘ that opens the text; `frAdd()` adds FR labels the translator really picks up.

## 0.83c beta · 2026-11-25

Design pass, rule 2: Today shows 3 things first.

- **Top of Today, always:**
  1. Calories left, with protein, carbs, fat and fibre as small rings instead of bars. The week line and week bars stay.
  2. A quick-log row: 🍽 Log food · 💧 +250 ml (shows today's water) · ⚖️ Weight (shows your latest).
  3. Today's workout, all day instead of afternoon only: Resume, ▶ Start, the cardio card, "✓ Done" once logged, or "Rest day".
- Everything else (supplements, tip, fasting, score, meal log, challenge, recovery, habits, weight) moves into a **More today** fold. It remembers if you left it open.
- **📌 Pin** in "✎ Arrange Today" keeps a section above the fold. "Log food" opens the fold by itself.
- Tab bar: back to the colourful icons ☀️ Today · 🍳 Kitchen · 🏋️ Train · 📈 Progress, as Serena preferred.
- No logic changes: same numbers, same data.

## 0.83b beta · 2026-11-25
- Design pass, step 2 (beginner rule 3): **4 tabs instead of 6: Today · Kitchen · Train · Progress**
  - Kitchen has Groceries inside it (switch at the top: Recipes / Plan & groceries); Progress = Calendar + Me (Calendar / Stats). Each remembers the last one used
  - Settings ⚙︎ on Today and Progress
  - Modes: nutrition only = Today · Kitchen · Progress; training only = Today · Train · Progress
  - Old names keep working: every button that opened Groceries, Calendar or Me opens the new place; new `?tab=` / `#tab=` links (today, kitchen/recipes, shop/groceries/plan, train, cal/calendar, me/stats, progress)
  - Bottom bar uses 4 matching line icons instead of mixed emoji; segmented switches have nested corners (inner = outer − padding)
  - One-time "What's new" note

## 0.83a beta · 2026-11-25
- Design pass, step 1 (foundations), no change in how anything works:
  - Design tokens in `:root`: colours in OKLCH (same plum palette, light + dark), radius scale (xs 4 · sm 8 · md 10 · lg 14 · xl 18 · pill) with nested cards one step smaller, spacing scale, semi-transparent borders, one shadow scale (dark mode: no shadows, sheets sit on a lighter surface instead), motion tokens, and everything still on prefers-reduced-motion. Hard-coded radii, shadows, transitions, overlay colour and white text on accents in the stylesheet now use the tokens; full-height sizes use `dvh`
  - Beginner rule 1, no "punishment red": going over (calories, week bar, week total, budget), a low nutrition score and the macro balance check use a calm plum-blue (`--over`); real warnings use a soft amber; red (`--danger`) is kept only for delete / discard buttons. Kind words when over ("a bit over today, that happens" · "the week can balance it")
  - Beginner rule 4, one text font: Figtree everywhere (headings too); Bricolage Grotesque only for big numbers, now 32 px (`--fs-num`); labels 14 px
  - Keyboard focus ring on every focusable element

## B&K Prep v4 · 2026-11-25
- Text review applied (Serena's 45 choices on the text review page): about a third fewer words (3,069 → 2,053 on the sample week; Plan −42 %, Shop −57 %). Same features, no logic changes
- Plan: week budget says "/ day until Sun", "Week ends +X kcal. Next week starts fresh.", "Meals until Sunday: −X % carbs & fat", "On track"; protein is one line with a small bar ("Protein from prep: 99 / 140 g a day"); nothing shown before the week starts; the "why" lines moved behind a small ⓘ
- Prep sessions: every step reads "Food amount · method" (one method each), recipes and snacks fold open on tap, no line for food that needs no cooking, "Fridge within 1 h, separate boxes", sauces on one line; seasoning tip behind ⓘ
- Build, Bowls, Goals: one short line each instead of explanations; meal sizes as three numbers (Bowl · Breakfast · Snack kcal); repeated sentences removed
- Shop: "This week ≈", "N days · X / Y g protein a day" (details behind ⓘ), "Tap a price to fix it · N estimated", one name per item (the French shop name), where to buy each sauce behind ⓘ, base meals folded
- Fix: the "Prep today" badge was grey and cut off since v3; it is readable again
- Service worker cache bumped to bk-prep-v4

## B&K Prep v3 · 2026-11-25
- Design pass to Serena's UI design system, same features, no logic changes: OKLCH colour tokens (plum palette, light + dark), concentric radii (cards 22 px with 14 px padding → 8 px inside; sheet, segmented controls and inputs follow the same rule), semi-transparent borders, one light-only shadow scale (dark mode = lighter surfaces), motion tokens with prefers-reduced-motion
- Same colour tokens and names as Body & Kitchen 0.83a (`--over` calm violet, `--warn` soft amber, `--danger` red, `--font-text` / `--font-num`).
- Beginner-friendly rules: going over the week is a calm violet note (`--over`), never red; red (`--danger`) stays only on delete buttons. One text font (Figtree, headings included); Bricolage Grotesque only for big numbers (24–32 px). Labels 12–14 px muted, no all-caps
- Tab bar: line icons matched to the label weight instead of emoji, translucent bar with blur; selected icon and ticked boxes appear with a short fade + blur
- 44 px touch targets, visible keyboard focus on every control, 100dvh sheets, picker header on the sheet surface in dark mode
- Service worker cache bumped to bk-prep-v3

## B&K Prep v2 · 2026-11-25
- Weekly calorie budget (Mon → Sun), following Body & Kitchen's Settings › Nutrition › Track calories (Prep's own By week / By day switch in Goals when not linked)
- Plan tab: Week budget card with kcal left, "≈ X kcal a day until Sunday", a bar Eaten / Prepped / Out + extras, the same 70–130 % guardrails and plain "+X kcal over" message as B&K, and a daily protein line (what the prepped meals bring, what has to come from meals out)
- Bowls from today to Sunday are re-solved for the day's share of the week in 5 % steps: carbs and fat change, protein stays; recipes and snacks keep their portion. Resized meals show "−15 %"; the Shop list uses the resized bowls and says how many kcal and grams of protein it covers
- Reads `bk-targets-v1` (B&K 0.82e) first: exact B&K targets, and B&K's own week numbers when written today. Fallback formula caught up with 0.82a (pace slider, Recomposition, macro %, high protein)
- Service worker cache bumped to bk-prep-v2

## 0.82e beta · 2026-11-25
- New local key `bk-targets-v1` for B&K Prep on the same site, written (debounced) on each save: `{at, kcalBy, t:{kcal,p,c,f}, week:{mon, before, ratio, status, finish}}` straight from `targets()` and `weekBudget(today)`. Read-only for Prep; nothing changes for B&K users

## 0.82d beta · 2026-11-25
- ▶ hold countdown on every timed and kg × s set row (inside the SEC box): counts down from the set's target seconds, short beeps at 3-2-1 and the long beep at 0, keeps the screen awake, then fills the seconds box. Tap ■ to stop early: it fills the seconds actually held. Doesn't tick the set by itself

## 0.82c beta · 2026-11-25
- Plan the week: leftovers only carry over to the new week if they were cooked in the last 3 days (Friday or later). The app now saves the date when you raise "already cooked"; portions without a date (cooked before this update) start the new week at zero

## 0.82b beta · 2026-11-25
- Fix: Groceries › Plan the week now really restarts on Monday. Before, only the week date changed and last week's recipes, portions and ticks stayed. Now a fresh, empty week starts (same as "Start a new week"), last week's plan is kept in history (last 12 weeks), and cooked portions not eaten yet carry over to "already cooked" (bug since 0.77o, when the plan started rolling over to the current week)

## 0.82a beta · 2026-11-25
- Settings › Goals: one row per goal with its value (Calories, Macros, Fasting, Water, Weight goal, Steps, Burned calories) and ↻ Recalculate plan (redoes targets from profile, phase and pace, shows old → new before saving; clears the manual calorie adjustment and manual targets)
- Pace slider Slow / Optimal / Fast in kg per week (loss 0.25–1 % of body weight, Optimal 0.5 %; gain 0.1–0.5 kg). Sets the deficit / surplus and so the weekly budget; shows the deficit and the date the goal weight is reached. Only used once moved; hidden in maintain / recomp phases
- Burned calories: Don't add · Add half · Smart (default: half of training above your usual 4-week average, max +300 kcal/day) · Add all. Uses each session's estimated kcal; added to the day in daily mode and to the week in weekly mode
- Target zones (belly, arms, glutes, hips, chest, legs, back, shoulders): one line says it isn't spot fat loss; zones add priority muscles when a program is built
- Personal details: sleep, water, habits (also in the first-launch Tracking step). Drive one kind tip at a time on Today (↻ for the next), the water goal (≈ 33 ml/kg, starts lower if you drink little; manual choice in Goals › Water) and the sleep target in Me. Water score and challenges use the water goal instead of a fixed 2 L
- Special occasion + date: countdown on Today and what's realistic by then at the current pace (never changes the pace)
- Body type now → target with simple drawings (Lean / Average / Soft / Fuller → Toned / Athletic / Curvy / Strong). Optional, private, only sets a first body-fat estimate when there's no scan

## 0.81b beta · 2026-11-25
- Fasting from the ＋ button: "⏳ Fasting" shows the running fast (elapsed / goal) with End fast now and "I ended at…", or Start fast now and "I started at…" (a time later than now means yesterday)
- Fasting settings sheet (Settings › Fasting and from the ＋ sheet): Enable fasting, preset cards Light 12 h · Moderate 14 h · Classic 16:8 · Custom 12–20 h (nothing above 20 h), usual start time, "start automatically at my usual time" (counts from that time unless food is logged after it), short safety note
- Logging food during a fast asks "End your fast now?" (Yes ends it at the food's time / No, it was a drink). Sport water is ignored
- History: each fast saves start, end, goal and goal met. Calendar day shows "⏳ 16 h 10 ✓"; Me › This week shows the week's fasts, goals met and the streak

## 0.81a beta · 2026-11-25
- Weekly calorie budget (Monday → Sunday). New setting Settings › Nutrition › Track calories: by week (default) / by day; also asked in the first-launch Food step
- Weekly mode: budget = 7 × daily calories, carbs and fat. Today shows kcal left today, "today you can eat ≈ X kcal" (what's left ÷ days left, today included), the week eaten / budget, and a Mon–Sun bar. Carbs and fat bars follow today's share; protein stays a daily minimum
- Guardrails: a day is never suggested under 70 % or over 130 % of a normal day. If the week is too far over, it says so plainly ("this week will finish +600 kcal over") instead of starving the last days. Past days with nothing logged count as on target
- Me › This week and the Calendar day view show the week bar; the nutrition score judges calories against the day's share of the week
- Daily mode is unchanged

## 0.80g beta · 2026-11-24
- Weighted holds: the 🏋️ Dumbbells × 1 / × 2 setting now works for weight × time exercises. Weighted Butterfly Stretch defaults to × 2: you write one dumbbell (4 kg) and the app shows "2×4 kg × 45 s", counts 8 kg in Records and Progress, and progresses in 2 kg dumbbell steps (4 → 6 kg each). Kg box reads "KG (EACH)". ⚖️ Steps button also offered for weighted holds

## 0.80f beta · 2026-11-24
- New logging mode: weight × time (weighted holds). Sets store kg + seconds; PREVIOUS, History and session cards show "5 kg × 45 s". Default for Weighted Butterfly Stretch and loaded holds (weighted / dumbbell / kettlebell / plate … planks, holds, dead bugs, wall sits); offered in the exercise's "How do you want to log it?" switch
- Records: heaviest weight held, longest hold, best hold at each weight. Progress: heaviest weight + longest hold charts. Volume counts 0
- Progression: +5 s per set up to the top of the time range, then the next weight step and back to the bottom of the range
- Old seconds-only sets still show (as 0 kg). History edit now also offers fields the old set didn't have (e.g. kg)

## 0.80e beta · 2026-11-24
- New exercise: Weighted Butterfly Stretch (stretch, adductors): seated, soles together, plate or dumbbell on the knees

## 0.80d beta · 2026-11-24
- Fix: the PREVIOUS column (live workout and Edit workout) matches each row to last time's set of the same kind and side (1L ↔ last 1L, warm-up ↔ warm-up) instead of the set in the same row position, so changing the order of L/R rows no longer shows the other side's numbers (bug since the Lyfta-style set rows)

## 0.80c beta · 2026-11-24
- Fix: left/right sets with "Rep range, set by set" each get their own target and placeholders (weight and reps from that side's last sets) instead of one weight for both sides (bug since 0.71, when this method was added)

## 0.80b beta · 2026-11-22
- Male muscle map: black background patches replaced with white + thin outlines, same style as the female map

## 0.80a beta · 2026-11-22
- New: app mode (Nutrition + training / Nutrition only / Training only), asked at first launch, switch in Settings, share links ?mode=food|train|full that open the app in that mode

## 0.79s beta · 2026-11-22
- History: the 20 Nov upper session put back in the order performed, with its 3 supersets

## 0.79r beta · 2026-11-22
- History: 22 Nov session put back in the order performed, with its 3 supersets

## 0.79q beta · 2026-11-22
- Workouts are saved in the order you actually did the exercises (first ticked set), supersets kept together and shown with a 🔗 Superset bracket in History

## 0.79p beta · 2026-11-20
- App opens from the saved copy after 4 s when the connection is weak instead of staying white

## 0.79o beta · 2026-11-19
- PO (position) sets: progression uses the average reps per position, range 8–12 per position; history of the same set style only; PO carried to the next workout; placeholders per position

## 0.79n beta · 2026-11-19
- Warm-ups on plate exercises round to whole 5 kg (80, 115 instead of 77.5, 117.5); leg machines incl. Lever Hip Thrust step 5 kg

## 0.79m beta · 2026-11-19
- Train: ⓘ button on the deload banner explains what a deload week is, why, how and when

## 0.79l beta · 2026-11-17
New 🍷 I drank yesterday button (+ menu): pick 1–5 and the app tells you whether to train normally, lightly, or rest; sessions after heavy drinking don't lower your targets.

## 0.79k beta · 2026-11-16
When a photo or description shows cooked rice, pasta or lentils, the app now converts to the dry weight before matching your raw ingredients, so calories aren't tripled.

## 0.79j beta · 2026-11-16
When you turn a working set into a warm-up, its weight and reps are set automatically from your first working set and a working set is added back.

## 0.79i beta · 2026-11-16
Leg press, hack squat, belt squats, Ground Base squat and hip thrust machine now go up in 5 kg steps (warm-ups included).

## 0.79h beta · 2026-11-16
Each exercise in a workout shows its order number next to its picture; it updates when you reorder.

## 0.79g beta · 2026-11-16
When you earn a weight increase, the target now goes above the weight saved in the workout plan.

## 0.79f beta · 2026-11-16
Warm-up weights you set in a workout now keep the same proportion of your first working set, so they go up when the working weight goes up.

## 0.79e beta · 2026-11-16
Your past Romanian deadlift sets are now under Smith Romanian Deadlift; today's 3 Romanian deadlift sets are logged as Ground Base Romanian Deadlift.

## 0.79d beta · 2026-11-16
New exercise Ground Base Romanian Deadlift. Switching an exercise whose sets are all logged now just renames it and keeps the sets.

## 0.79c beta · 2026-11-16
Romanian deadlift and other two-sided exercises saved with left/right sets are cleaned up in your workouts and start with normal sets.

## 0.79b beta · 2026-11-16
Switching from a one-sided exercise (e.g. Bulgarian split squat) to a two-sided one (e.g. Smith RDL) now removes the left/right sets, and the reverse adds them.

## 0.79a beta · 2026-11-16
One-arm, one-leg and one-side stretches run left then right; circles run forward then backward, with a switch countdown between.

## 0.79 beta · 2026-11-16
Stretching now has a big timer, a get-ready countdown between poses, 3-2-1 beeps, side-switch cue, pause/skip, and keeps the screen on.

## 0.78a beta · 2026-11-14
Exercise names restored (Lever Hip Thrust, Lever Seated Reverse Fly, Weighted Back Extension (Glute Focus)); history kept.

## 0.78 beta · 2026-11-14
New 🏋️ My gym list in the Library (by area), gym machines first in every search, and clearer machine names.

## 0.77r beta · 2026-11-14
Weighted Back Extension (Glute Focus) now has a machine weight: 11 kg (GluteBuilder Dual 45 Hip Extension).

## 0.77q beta · 2026-11-14
Weighted Back Extension (Glute Focus) now has a machine weight: 11 kg (GluteBuilder Dual 45 Hip Extension).

## 0.77p beta · 2026-11-13
Tap the sport water entry in Today, or edit a past workout, to change the number of refills; water, kcal and the workout update together.

## 0.77o beta · 2026-11-13
The meal planner no longer gets stuck on an old week, so planned meals show up in Today.

## 0.77n beta · 2026-11-13
Pin stacks can start with several first weights (e.g. 2.5 then 6, then every 3.5). Cable exercises default to the Life Fitness stack, with a button to apply it to all cables.

## 0.77m beta · 2026-11-13
The Possible weights preview now updates as you edit First / Then every.

## 0.77l beta · 2026-11-13
Iso-lateral machine weight is per arm (shoulder press set to 4.5 kg per arm).

## 0.77k beta · 2026-11-13
Iso-lateral exercises now log all left sets, then all right sets. Past iso-lateral sets were converted to per-arm weights.

## 0.77j beta · 2026-11-13
The old Good morning sheet no longer pops up; only the new morning check-in remains.

## 0.77i beta · 2026-11-13
Check-in: pick your sleep with hour/minute wheels (or the quick buttons). Today › Supplements uses the same tap tiles as the check-in, with the time under each one taken.

## 0.77h beta · 2026-11-12
Sport water: ＋ Missed refill adds a refill you forgot without restarting the refill timer. The ↑ button hides while the rest timer is on screen.

## 0.77g beta · 2026-11-12
One-sided exercises: all Left sets first (warm-up included), then all Right sets; full rest between sets on the same leg, short rest when you switch legs.

## 0.77f beta · 2026-11-12
One-sided exercises (per leg / per arm / single-leg / one-arm…) now start with Left and Right sets automatically, warm-ups included.

## 0.77e beta · 2026-11-12
Rep range on position (PO) sets: each position must land in the range; the weakest position decides up / same / down.

## 0.77d beta · 2026-11-12
New cardio: E-bike ride (search 'e-bike', 'bike share' or 'vélo électrique'); counts about 4 METs, lighter than regular cycling. Workout calories now use each cardio activity's own intensity.

## 0.77c beta · 2026-11-12
Muscle recovery: the list updates as soon as you choose Fine / A bit sore / Very sore.

## 0.77b beta · 2026-11-10
Recovery: compound lifts count less for the muscles that only help (e.g. glutes on hack squat/leg press), fatigue adds up more gently; tapping 🙂 Fine keeps the muscle at 80 % or more for today.

## 0.77a beta · 2026-11-10
Recovery: hard sets count more (RIR/failure), fatigue stays high the first day, calves 72 h, extra after a 10-day break; tap a muscle and say how it feels (fine / a bit sore / very sore) and that overrides the estimate for today. 'Today/yesterday' now follows the calendar.

## 0.77 beta · 2026-11-10
Morning check-in: first open of the day asks sleep (📲 B&K Sleep shortcut, chips or type), energy (5 faces), then supplement tiles (tap = taken, time editable). ☀️ next to Sleep reopens it.

## 0.76a beta · 2026-11-10
Running low list now pops up when you open Groceries (once a day), not Kitchen.

## 0.76 beta · 2026-11-10
Workout in progress: a clean bar above the tabs (green dot, workout name, timer, ▶). Sismo: ‹ › arrows between steps. Fixed: Library ＋ New exercise did nothing; a settings ⓘ didn't open (French apostrophe).

## 0.75d beta · 2026-11-09
Sismo › area step: smaller 3-column body diagrams so every area fits without scrolling; ↑ button hidden over pop-ups.

## 0.75c beta · 2026-11-09
Edit a past workout: Started / Ended / Minutes sit in three even boxes that no longer overlap; Cancel and Save are full-width below.

## 0.75b beta · 2026-11-09
Sismo › area step shows front/back body diagrams with the targeted muscles in red, like on the machine.

## 0.75a beta · 2026-11-09
Calendar › Edit a past workout: add, change or remove its Sismo session; shown on the day's workout card.

## 0.75 beta · 2026-11-09
Finish workout › 📳 I did a Sismo session: mode, then area, then level, then minutes, one question at a time. Shown in the workout's details.

## 0.74a beta · 2026-11-09
Machine weight › 🛠 Fix older sessions logged as the total: tick the sessions where you wrote machine + plates and the app removes the machine weight so history, records and progression match. Asked automatically when you switch to 'plates only'.

## 0.74 beta · 2026-10-23
RIR: tap the small RIR tag on any reps box to log reps in reserve (5+…0); shows as '70 kg × 10 @ 1' in history and counts in the 1RM estimate.

## 0.73c beta · 2026-10-23
Setup › Areas to prioritise: middle back, back width, shoulders, triceps, arms, chest, quads, hamstrings; the generated program adapts (elbows-out rows, overhead triceps first, focus day).

## 0.73b beta · 2026-10-23
Workout letters are re-lettered in list order (no gaps) after a delete; history keeps the right names.

## 0.73a beta · 2026-10-23
Warm-up sets now suggest weight and reps from your working weight (about 50 % × 8 then 75 % × 5, or 60 % × 6 for a single warm-up).

## 0.73 beta · 2026-10-23
↑ Back-to-top arrow on every tab and long sheet; importing workouts renames older ones with the same name and can set your week.

## 0.72h beta · 2026-10-23
Photos: Show/Hide button is always there.

## 0.72g beta · 2026-10-23
Progress photos: latest session only in Me (small strip), All photos by date, ⇆ Compare two dates side by side, add several at once.

## 0.72f beta · 2026-10-23
Progress photos are blurred by default; 👁 Show reveals them and they blur again when you leave the app.

## 0.72e beta · 2026-10-23
Muscle thumbnails are drawn as sharp images (no more pixels); the workout progress line no longer crosses the Finish button.

## 0.72d beta · 2026-10-23
Alternatives: your own exercises that work the same muscles come first (e.g. Lat pulldown ↔ Assisted Chin-Up, Seated cable row ↔ One-arm dumbbell row).

## 0.72c beta · 2026-10-23
Rep range per exercise: ••• › 🎯 Rep range (4–6 … 15–20 or your own) in Edit workout, the plan and during a workout; shown under each exercise.

## 0.72b beta · 2026-10-23
Edit workout: hold ≡ and drag an exercise up or down.

## 0.72a beta · 2026-10-23
Library › exercise page: ⚖️ Steps button opens the weight steps.

## 0.72 beta · 2026-10-23
Weight steps per exercise (plates, pin stack with add-ons, dumbbells 2 kg); progression jumps to the next weight that really exists.

## 0.71 beta · 2026-10-23
New progression method: Rep range, set by set (to failure, 3 min rest; over the range → +1 step next set, in range → same, under → back to previous weight; next time start at your heaviest weight and beat the reps).

## 0.70d beta · 2026-10-23
Calendar › Edit: one row per set (number or L/R tag, kg, reps) with column headers; Cancel/Save at the top.

## 0.70c beta · 2026-10-23
Left vs right: tap a session to open that workout (◀ comes back); sessions with a likely typo (one side 2.5× heavier) are flagged ⚠ and not counted.

## 0.70b beta · 2026-10-23
Left vs right: average of the last 4 sessions, warm-ups/drop sets excluded, a side with no weight uses the other side's; tap a row to see each session.

## 0.70a beta · 2026-10-23
Steps: if the Paste button can't read the clipboard, the box gets focus — long-press › Paste saves instantly; accepts 8 432 / 8,432.

## 0.70 beta · 2026-10-23
- 📲 next to Steps in Today runs the 'B&K Steps' shortcut (reads today's steps from Health and copies them). When you come back, a card offers Paste (or type the number). Setup steps in Settings › How Body & Kitchen works › iPhone shortcuts: B&K Steps.

## 0.69k beta · 2026-10-23
- Workout summary cards: bigger emoji, numbers and body map, centred in the card so there's no empty space underneath.

## 0.69j beta · 2026-10-23
- One Abdominal Crunch Machine instead of 7 near-identical entries (Machine Crunch, Machine Ab Crunch, Lever Seated Crunch ×3, Crunches on Machine, Lever Ab Crunch). Those names still find it in search, it gets the 🎬 Demo, and anything logged under them moves over. MTS Abdominal Crunch Machine, kneeling and oblique machine crunches stay separate.

## 0.69i beta · 2026-10-23
- Renamed to Abdominal Crunch Machine and MTS Abdominal Crunch Machine (search 'hammer strength' still finds them). Anything already logged under the old names moves over automatically.

## 0.69h beta · 2026-10-23
- Library: Hammer Strength Abdominal Crunch and Hammer Strength MTS Abdominal Crunch (machine, abs + obliques), with How to steps in English and French.

## 0.69g beta · 2026-10-23
- Positions (PO) sets: one small box per position instead of typing 10+10+10. Choose which positions you do (2 or 3: forward / upright / back) with the chips under the sets; already-typed reps follow their position.

## 0.69f beta · 2026-10-23
- Dumbbells: you log the weight of one dumbbell. Two-handed dumbbell exercises count × 2 in volume (now also in the live counter, which used to count × 1). For one-sided moves like Bulgarian split squats, choose 1 or 2 dumbbells (🏋️ on the exercise page or in its ••• menu). Weight and 1RM records stay per dumbbell.

## 0.69e beta · 2026-10-23
- Machine weight now first asks what you write in KG: the total (machine included, nothing is added) or only the plates (then enter the empty machine's weight).

## 0.69d beta · 2026-10-23
- Machine weight: the first time you tick a set on a machine exercise (leg press, smith, hack squat, lever machines…), the app asks how much the machine adds by itself (sled, carriage, bar), or 0 for a weight-stack machine. It's added to that exercise's estimated 1RM, heaviest weight and volume, so Progress and Records are accurate. Change it any time from the exercise page (⚖️) or the exercise's ••• menu.

## 0.69c beta · 2026-10-23
- Edit exercise (muscles): removed the Sets / Reps per set fields and their note; sets and reps are set in Edit workout.

## 0.69b beta · 2026-10-23
- Exercise page: How to is now a folded 📖 button; tap to open the steps.

## 0.69a beta · 2026-10-23
- 917 new exercises in the library (from exercises-dataset, MIT), with muscles, equipment and movement group.
- Step-by-step instructions (French when the app is in French) on ~1,500 exercises, including 47 of the 71 in your workouts.
- 🎬 Demo button next to YouTube: opens the exercise's animation on the dataset's GitHub page (animations © Gym visual, not stored in the app).

## 0.69 beta · 2026-10-23
- Stretches for every workout, chosen by its type (Upper / Lower / Full body / Cardio): 'Stretch Time 🧘🏾‍♀️' when you start, a Pre-workout row above the first exercise and a Post-workout row after the last one. Each opens a card with a timer and a tick per stretch; the next timer starts by itself, and the card closes when all are ticked. Upper pre-workout has Version 1 / Version 2. ✎ to remove, add (from the stretching library or your own) or change times; Reset brings the default list back. Also on each workout page (Pre / Post buttons).

## 0.68k beta · 2026-10-23
- Library: line-drawing icons for Stretching & mobility (stretching figure) and Cardio (treadmill).
- Butt Kicks now has muscles (hamstrings, plus quads and calves) and sits in Cardio, so the empty Other group is gone.

## 0.68j beta · 2026-10-23
- Workout timer: button rows fill the whole width. Steps goal centred. Today: quick picks removed, meal time on the left.

## 0.68i beta · 2026-10-23
- Appearance: System / Light / Dark / Auto on one line; Auto lets you choose the dark-mode hours (🌙 from → ☀️ until).
- Chip rows and their titles are centred across the app (palettes, rest between sides, seconds, iPhone timer…); removed the extra wording and the launch-delay line.

## 0.68h beta · 2026-10-23
- Picture picker shows the recipe's name at the top; flags sorted A–Z.

## 0.68g beta · 2026-10-23
- Recipe picture picker: two sections, each with its own search bar: Food (≈150 food and drink emojis, searchable in English and French, e.g. plantain, attiéké, piment) and Flags (every country flag on iPhone, searchable by country name in English or French). Picks stay selected while you search.

## 0.68f beta · 2026-10-23
- Recipe picture: combine up to 4 emojis (e.g. 🍚🐟🍌 for attiéké, tilapia & alloco); 48 emojis including plantain, corn, sweet potato, peanuts, onion, tomato, Ivorian and Senegalese flags.
- Log food: Quick add removed; barcode / product search is one field with 📷 scan and 🔍 (a barcode number is detected automatically).

## 0.68e beta · 2026-10-23
- Fix: Edit recipe in a recipe's ••• menu did nothing.
- Recipe picture: choose the emoji for any of your recipes (tap the big picture on the recipe page, ••• › Change picture, or in Edit recipe); Automatic brings back the default.

## 0.68d beta · 2026-10-23
- Supplements & medication: interactions and daily totals as two tiles (details on tap), supplements as rows (tap to edit), New + quick-add suggestions in one scrolling row, medication as rows with a one-line add; explanations behind ⓘ.
- 'How much do you have at home?' shortened to one line.

## 0.68c beta · 2026-10-23
- Kitchen › Plan my week: tap the card again to close it; the week is a compact list of meal pills, tap any meal to swap the recipe; cost and buttons on one line, no long text.
- Settings: painful joints and foods to avoid are picked from a list (with Other… for anything else); switches fixed.
- Today › Log food: meals as one segmented row, Crous / Describe / Quick add as three equal buttons, ingredient + quantity + unit + ＋ on one line, recipe + portions + ＋ on one line.

## 0.68b beta · 2026-10-23
- Me: phase as a header with icon (explanation behind ⓘ), phase chips in one row, calories / progression / phase plan as three tiles; check-in tips as short icon lines; Health as three rows (conditions, maintenance, doctor-guided targets in a sheet).
- Settings: bedtime as one row with ⓘ; My body as tiles (sex, age, height, start, goal, activity, maintenance, target); AI as one status row; My gym as chips + switches + tiles; Data: backup, restore, CSV import/export, remove imported and redo setup as one list.
- Calendar: meals as folded cards (icon, items, protein, kcal) and the day total as tiles; legend behind ⓘ.

## 0.68a beta · 2026-10-23
- Groceries: portions to cook as rows with − / + steppers; meal prep days as one selector; cook days list recipes with × portions; grocery list with a big total, budget bar, Shopping mode + receipt + share buttons; items as clean tick rows (name, pack, price) grouped by aisle with icons, details on tap; pantry rows with ✓ / 🛒; home stock without the repeated Adjust lines.

## 0.68 beta · 2026-10-23
- Today: day-summary line removed; saved meals, favourites and recents in one scrolling Quick picks row; supplement details and the energy warning behind ⓘ; simpler Strength level explanation.
- Kitchen: round search bar, Plan my week as a single card (details behind ⓘ), meal and cuisine filters as scrolling rows, recipes as a picture grid. Tapping a recipe opens a recipe page (macros as tiles, Ingredients / Method tabs, Add or Start cooking). Import / export recipes behind •••.

## 0.67d beta · 2026-10-23
- Fix: muscle pictures (exercise thumbnails, library tiles, recovery) were blank on iPhone; they are now drawn directly on the page.
- Cards and sheets: drag down from the top to close them (small grab handle on top); the page underneath no longer scrolls while a card is open.

## 0.67c beta · 2026-10-23
- Exercise page: tapping a workout in History, or a record in Records, opens that workout's detail; ‹ brings you back to the exercise.

## 0.67b beta · 2026-10-23
- Calendar: each workout is now a clean card (tile, name, time · duration, Exercises / Sets / Volume, one row per exercise with picture, sets and best set). Tap it for the full detail; View / Edit sets / Delete moved behind •••.

## 0.67a beta · 2026-10-23
- History › 📅 Calendar: your whole workout history month by month, each workout as a coloured circle with its name; tap one to open its detail.
- Workout detail: sets shown as SET / WEIGHT & REPS / 1RM rows.
- New comparison: 🛥️ a yacht (from 18 t).

## 0.67 beta · 2026-10-23
- Workout detail (History, Calendar › View): body map, duration, volume, calories, sets, AI analysis (highlights / keep going / next tip; offline summary when AI isn't available), private note, and insight cards: workout split (tap a muscle for its exercises), training zones, personal records, volume over time, strength level.
- Muscle recovery: tap a muscle to see the exercises and sets from the last 7 days, how much each one costs, and when it will be fully recovered.
- Finish workout redesigned like Lyfta (title, "How'd it go?", photo, date & time, duration, how hard 1–10, energy, discomfort, Save, Discard), followed by a "Keep it up!" summary: swipeable cards (streak, weight lifted + body map, "that's like lifting…", exercise list), Share, and ＋ for all the stats.
- Live workout: progress bar under the top bar; bar and Finish button turn green when every set is done.
- Library: new outline illustrations for every piece of equipment; Movement groups audited (≈150 exercises moved to the right group, e.g. triceps kickbacks out of Glute Kickback, tibialis curls into a new Tibialis Raise group).
- Plan & log: the long explanations under the week moved behind ⓘ.

## 0.66c beta · 2026-10-23
- "Next time" after a workout, simplified: muscle picture, exercise name, one big target (weight · sets × reps), a coloured badge (⬆ Heavier / +1 rep / = Same / ⬇ Lighter / ★ New) and one short goal line (🎯 reps → next weight). Explanations moved behind ⓘ.
- Fix: the ••• menu in Edit workout could fail to open (0.66a).

## 0.66b beta · 2026-10-23
- Drop sets: no rest timer before a drop set any more (just a "go straight away" note); the full rest starts after the drop set.

## 0.66a beta · 2026-10-23
- Rest between sides for one-arm / one-leg sets: a short timer (20 s by default) after the first side, then the full rest after both. Default in Me › Settings › Workout timer (None / Short 10–45 s / Full rest); per exercise in its ••• menu (live workout and Edit workout).

## 0.66 beta · 2026-10-23
- Muscle recovery, Lyfta-style: overall % ring, then Push / Pull / Legs / Core / Accessories with muscle pictures, last exercise and a coloured %. Each completed set tires its muscles (half for secondary ones); fatigue fades over 48 h (small muscles) to 72 h (big ones). Card on Today (can be moved or hidden in Arrange Today), in History and in Progress.
- New History tab in Train: every workout by month with date, duration, sets and volume; tap one to see every set, or jump to it in the calendar.
- Export workout history as a CSV in Lyfta's format (Me › Settings › Workout history), which can be imported back here or into another app.
- French labels for the library and equipment names.

## 0.65 beta · 2026-10-23
- Edit workout, Lyfta-style: top bar with ✕ (discard changes) and Save, big title, borderless "Notes…", 💪 Muscles targeted kept, workout type as a small selector.
- Muscle pictures: every exercise row (workout page, editor, library) shows a thumbnail with its main muscle highlighted.
- Library redesigned: round search bar, Muscles / Equipment / Movements as a grid of picture tiles (muscle maps and equipment icons); tap a tile to see its exercises as picture rows with a select circle.

## 0.64d beta · 2026-10-23
- Workouts list redesigned like Lyfta: coloured tile, name, "N exercises • last done", ▶ to start straight away, ••• for everything else. No more exercise lists or Open/Edit/+ Exercises buttons; tap a row to open it.

## 0.64c beta · 2026-10-23
- Set tables (edit routine and live workout): "Previous" column centred, weight and reps cells wider and equal, like Lyfta.

## 0.64b beta · 2026-10-23
- Workout page is now read-only, like Lyfta: summary card (sets, duration, exercises), "last performed", and a clean list of "N sets • reps". No × buttons and no add-exercise search; tap an exercise to open its page.
- Editing, adding exercises, an empty workout and warnings are all behind the ••• menu. Per-exercise progression method moved to the ••• menu inside Edit workout.
- Library "＋ New" exercise now opens in its own sheet.

## 0.64a beta · 2026-10-23
- Workout editor redesigned like Lyfta: every exercise is folded; tap one to unfold its sets, tap again (or another one) to fold it back.
- New ••• menu per exercise: Video & history, Superset, Replace exercise, Pinned note, Change weight unit, Move up/down, Delete from workout.
- Removed the global Reps field (each set has its own values now) and the "⇄ next" superset chip.

## 0.64 beta · 2026-10-23
- **＋ quick button** on every tab: log food, describe a meal, photo of a meal, water +250 ml, weight, start/resume workout (and fasting when on).
- **Food photo logging:** take a photo, Claude estimates foods and grams, check and add (in Describe your meal too).
- **Macro balance:** ••• on the calories card › Edit macro balance (sliders, must total 100 %, protein minimum protected, Reset to recommended) or Calorie adjustment.
- **Statistics** (Me › This week › 📊): week by week, calories, macro balance, protein (per day and per meal), fibre, water, weight (8 weeks), food diversity (ingredients this week vs last, top 10), each with a one-line tip.
- **Arrange Today:** reorder or hide the cards (button at the bottom of Today). New Weight card.
- **Challenges & streak** (no points): 4 daily, 5–7 weekly, 🔥 streak of active days.
- **Optional fasting timer** (Settings › Fasting, 12–20 h): Today card, start/end, counts in weekly challenges.

## 0.63 beta · 2026-10-23
- **Side + set type together:** Left/Right is now a separate choice, so a set can be R + Failure, L + Drop set, etc. One side still counts as ½ set.
- **Compact set-type picker:** side row (Both / Left / Right) + one line per type; explanations behind ⓘ Infos.
- **Edit a workout set by set** (like Lyfta): each exercise shows SET · PREVIOUS · KG · REPS rows, + Add set, tap the set number to change its type/side or remove it. The live workout is pre-filled with exactly those rows. After each workout, every set where you hit the reps goes up next time (2.5 kg, or 1–5 kg depending on the exercise); Maintain method and pain answers hold it.
- **Moving exercises no longer jumps to the top** (edit page, plan and live workout).
- **Drag to reorder during a workout:** hold ⠿ on an exercise and drag it (↑/↓ in ••• still work).
- **Exercise notes are kept:** the note under an exercise is saved with the session (Calendar, History) and pre-filled next time.
- **Exercise page with tabs:** About (muscles, how-to, ▶ YouTube search, alternatives), History (every session, sets and 1RM per set), Progress (charts), Records (est. 1RM, max weight, max reps, best session and single-set volume, record history, estimated performance 1–12 reps; ≈ when based on 15+ reps). Includes history logged under the same exercise's other names.

## 0.62a beta · 2026-10-22
- Start cooking now asks how many portions to make when a recipe makes more than one (1 … all). Ingredient amounts scale to the choice; steps show a reminder that the amounts written in the text are for the full recipe.

## 0.62 beta · 2026-10-21
- New phase **Recomposition** (lose fat and build muscle): maintenance × 0.90 (no deficit if BMI is under 20), protein 2 g/kg, fat 30 %, 8,000 steps.
- Fix: the setup goal "Lose fat and build muscle" no longer gives a surplus (Build & define) when BMI is under 25. It now gives Recomposition (BMI under 25) or Fat loss (25+). People already in the wrong phase are moved once, with a message.
- New option in Me › Phase: **High protein** (2 g per kg of body weight, max 220 g). Carbs go down by the same amount.

## 0.61a beta · 2026-10-21
- French: Discover recipe names and their steps are translated (also in cooking mode, and in your planner once added).
- French units also cover ¾ c. à c., gousses; cooking mode shows ÉTAPE 1, 2…

## 0.61 beta · 2026-10-21
- **Language setting** (Settings › Language): English or Français. Switches the whole app instantly, no reload: screens, buttons, pop-ups, coaching lines, warnings, help pages.
- French dates (lundi 5 octobre), French units (c. à s., c. à c., pincée, pièce, boîte), decimal commas and spaced thousands.
- Claude's scan analysis replies in French when French is on.
- Exercise names, food and recipe names, and iPhone Shortcut action names stay in English.

## 0.60b beta
- Fix: Build & define no longer adds a surplus when body fat is high (32 %+ women, 22 %+ men from the last scan, or BMI 30+ without a scan). It switches to recomposition: 15 % under maintenance, protein 2 g/kg, fat 30 %, 8,000 steps. Example: 2,711 kcal / 365 g carbs → 2,281 kcal / 242 g carbs.

## 0.60a beta
- Setup: the goal weight box shows a suggested weight in grey (healthy BMI for the height: BMI 24.9 if above 25, BMI 20 if under 18.5, otherwise the current weight), updated as height and weight are typed.

## 0.60 beta (text review)
- About 215 texts shortened or removed across every tab, following the text review (202 shortened, 22 deleted; AI instructions and exercise data unchanged).
- Charts: tap a dot or bar to see its value and date.
- Log food: amount + unit (g, ml, tbsp, tsp, pinch, cup, piece, can), unit picked automatically for the ingredient.
- Scan page: reading conditions moved behind an "ⓘ Reading conditions" button; posture and mobility priorities have "＋ Choose exercises" to tick and add them to workouts (replaces the library chip list).

## 0.59z beta
- Calendar: removed the workout legend line; only the nutrition score dot is explained.

## 0.59y beta
- Calendar: the list of every workout letter under the month is gone; one line explains that the colour shows the workout and tapping a day shows it.

## 0.59x beta
- Workout files can now add exercises to existing workouts ("addTo"), matched by workout name or letter, never adding the same exercise twice.
- Train › Progress: warning when a main muscle (chest, back, shoulders, biceps, triceps, abs, glutes, quads, hamstrings, calves) gets under 4 sets a week in your plan, with a button to find exercises for it.
- Static holds (RKC plank, forearm/weighted/Copenhagen/side planks, hollow body hold, Pallof iso-hold…) are logged in seconds instead of kg × reps.

## 0.59w beta
- Train › Progress: new "📈 Progression methods" card. For each exercise of this week it detects how you actually log it (double, linear, pyramid, reverse pyramid, top set + back-off, volume, undulating) and which method made you progress fastest: estimated-strength gain per week in fat loss/maintain, volume gain in building. Needs 3+ weeks with a method; falls back to your other compound or isolation exercises when the exercise itself has too little history.
- "Switch to …" button applies the method to that exercise in every workout; when the best method is clearly better, the 🎯 line in workouts suggests it too (📈).
- Shows what it detected on exercises you logged before that aren't in this week.

## 0.59v beta
- Workout ••• menu: "Muscles this workout targets" anatomy figure (main target in red, also-worked in blue) with sets per muscle.
- Edit workout: the same figure ("💪 Muscles targeted"), updated live when you change sets, move/remove exercises or add exercises (adding from the editor now brings you back to it).

## 0.59u beta
- Claude's scan analysis: each suggested exercise is now a "＋" button: matched to the library, sets/reps read from the suggestion (per side → L/R sets, minutes for cardio), choose the workout (best fit first), Add or Replace. "＋ Add all to my workouts" spreads them over the week (untick or change the workout first); suggestions already in a workout are left unticked.
- Added exercises carry the 🎯 reason, stay until the next scan, max 2 added per workout; replacements don't count toward the 2 and the original exercise comes back at the next scan if no longer needed.
- New analyses ask Claude for structured suggestions and a replacement only when needed (e.g. pull sets under 2× push with rounded shoulders); weekly push/pull sets shown in the rounded-shoulder insight.
- Coherence checks: lean mass up more than 1 kg in under 3 weeks → flagged as mostly water; fat vs waist disagreement flagged from the next scan with measurements.

## 0.59t beta
- VisBody import reads the two new pages: body circumferences (neck, arms, chest, 3 waist heights, hips, thighs, thighs above knee, calves) and shoulder mobility (arm raised to the side / in front, left and right).
- Scan page: "Body measurements" and "Shoulder mobility" tables with the change from the previous scan; angles under 170° in orange.
- Circumferences are also saved in body measurements (mid waist = waist).
- New improvement rule: shoulder mobility under 170° → wall slides, doorway pec stretch, thoracic extension; waist change insight.
- Fix: a scan less than 2 weeks after the previous one no longer says "On track: −0.3 %/week" when weight went up.

## 0.59s beta (report #8)
- B&K Timer help: one Cancel Timer before Start Timer (no Repeat), so only one timer ever runs.
- New progression method "Top set + back-off": 1 top set (T) at about half your usual reps, then back-off sets (B) ~10 % lighter for your usual reps; only the top set drives progression (e.g. 80×8 stuck → 90×4 then 3 × 80×8).
- Stall detection on every exercise: same top weight and no rep gain for 3 sessions → ⚡ suggestion with a Switch button: top set + back-off (under 10 reps) or pyramid (10+ reps).
- Change the progression method during a workout (exercise ••• › Progression method): sets not done yet are rebuilt; at Finish the app asks whether to keep it.
- Drop sets pre-filled at −15 % with the same reps as the set before (was −25 %); back-off sets at −10 % (was −12.5 %).

## 0.59r beta
- Manual: B&K Timer section rewritten step by step (Get Numbers from Input › Repeat 3 times › Cancel Timer › End Repeat › Start Timer), with a test step and a fix if Cancel Timer errors when no timer is running.

## 0.59q beta
- New set type **PO · Positions**: one set done in several positions without resting (hip abduction 10 forward + 10 upright + 10 back, or 21s curls 7+7+7). Type reps as 10+10+10. 1 set, all reps count for volume, progression uses the total.
- Coaching and time estimate understand reps written as 7+7+7.
- Manual: B&K Timer shortcut now starts with Repeat 3 × Cancel Timer, so old timers are cleared before a new rest timer starts.

## 0.59p beta
- Train: tapping a day in "Your week" shows that day's workout below again (and outlines the day). Long-press still drags/moves.
- Estimated workout time (≈ 45 min) on the workout card and in the Workouts list, from reps (~3.5 s per rep + 10 s setup per set), your rest times, supersets (rest after each round) and L/R pairs.
- Library: new "Glute Lunge Machine" (lower body, one leg; also found as "machine lunge", "fente machine").

## 0.59o beta
- Recipes: new **▶ Start cooking** mode. Full-screen, one step per screen with a progress bar ("2 of 8"), swipe or Back/Next.
- Servings stepper scales every ingredient and the side; tick ingredients off as you get them out.
- Times in a step ("20 min", "3-4 min", "1 hour") become timer buttons. Several timers can run at once, shown in a bar at the top with +1 min, pause and stop; beeps and vibrates when done (and starts your iPhone timer if that's switched on).
- Each step lists the ingredients it uses, with amounts for your servings. Screen stays awake while cooking.
- Editor: start a step with "Title: …" to name it in cooking mode.

## 0.59n beta
- **Home stock order:** ingredients needed by this week's menu come first, most urgent at the top. The rest (even if running low) go below, and move up as soon as a planned meal needs them.

## 0.59m beta
- Space added between "See all recipes" and "＋ New recipe".

## 0.59l beta
- **My ingredients:** the list now comes first (5 shown, then See all), with the search above it. "＋ New ingredient" (name, macros, price, aisle) is folded below, and Edit on an ingredient opens it.

## 0.59k beta
- **Kitchen › My recipes, new order:** Share recipes, My recipes, ＋ New recipe (now folded like the others; it opens by itself when you tap Edit on a recipe), My ingredients, Shops, Add from a supermarket.

## 0.59j beta
- **How each ingredient is bought:** by the piece, in packs, or loose by weight (Home stock › Adjust › "Bought").
  - Set by default for the obvious ones: by the piece for carrots, onions, tomatoes, apples, bananas, lemons, peppers, courgettes, cucumbers, avocados, sweet potatoes, plantains, broccoli; in packs for spinach.
  - The grocery list says "3 pieces", "2 × 250 g pack", "300 g loose", "1 bulb" (garlic) or "1 bunch" (herbs).
- **No guessing:** fruit and veg with no buying mode yet appear in "How do you buy these?" at the top of Groceries. By the piece asks the weight of one piece if unknown, and In packs asks the pack size.
- **Piece items:** the stock gauge now compares what you have with what this week's meals need. Stock counts in pieces, "1 piece ≈ g" is editable in Adjust, and adding a piece ingredient to a recipe switches it to pieces automatically.

## 0.59i beta
- **Receipts recognise your existing ingredients** even when the receipt line is written differently ("ST MICHEL MADELEINES 500 g" → your "Madeleines St Michel"). Lines matched this way show "✓ matched to yours".
- **Merge duplicate ingredients:** Home stock › Adjust › "⇄ Same as another ingredient? Merge".
  - Stock, brands, prices, recipes, the grocery list and receipt memory move to the ingredient you pick, and the duplicate disappears.
  - Next receipts go straight to the right one.

## 0.59h beta
- **Receipts use the ingredient's unit:** ml for oils and sauces, pieces for eggs and onions, g for the rest, with a g / ml / pcs switch per line. You can also type "1.5L", "500g" or "12pcs". Stock and prices are still saved correctly.

## 0.59g beta
- **Assisted machines** (assisted pull-up, chin-up, dip, Gravitron):
  - the weight you enter is the **assistance** (the column says ASSIST KG);
  - the real load (body weight − assistance) is used for volume and strength charts;
  - progression **lowers** the assistance when you hit your reps ("Next: 47.5 kg assistance… Less help than last time (50 kg)"), and says when you're ready for no assistance;
  - percentage-based methods (undulating, pyramids) switch to double progression for these.
  - Band-assisted exercises are not affected.

## 0.59f beta
- Duplicate check: "Machine Side Lateral Raises" is now merged with "Machine Lateral Raise".

## 0.59e beta
- **Recipes show kitchen units:** tbsp, tsp, a pinch, pieces and cloves. Grams are shown in brackets only for bigger amounts.
- **Sides:** the "With sides (…)" line under the title and the batch totals are gone. Instead, "For the side (per portion)" with a table, and the "(counted in the groceries)" mention is gone.
- **Recipe editor:**
  - sides now have a unit (g, ml, tbsp, tsp, pinch, piece…), like ingredients;
  - you can edit the **Instructions** (one step per line) and a **Note**.

## 0.59d beta
- **Test my shortcuts** at the top of Settings › 📖 How Body & Kitchen works: a 10-second timer and a reminder in 2 minutes.
- **kg ⇄ lb** per exercise also in the workout editor (Workouts › Edit). Starting weights show in lb too.

## 0.59c beta
- **Duplicate exercises removed from the Library** (about 200).
  - Same exercise under several names: word order ("Barbell Decline Bench Press" / "Decline Barbell Bench Press"), plurals ("Crunch" / "Crunches"), Lever = Machine ("Lever Leg Extension" / "Machine Leg Extension"), "Assisted" = machine-assisted, and names missing their usual equipment ("Hammer curl" / "Dumbbell Hammer Curl").
  - One name is kept, always the one you've used if you have history. The others still find it in search, and its info shows "Same as: …".
  - Exercises you've already logged are never hidden.

## 0.59b beta
- **＋ Empty workout** next to ▶ Start: a blank live workout where you add exercises as you go. When you finish, it offers to **save it as a new workout** (name it, the next free letter is used).
- **Two (or more) workouts the same day:** finish one, then start another. Both are saved separately (history, charts, calendar), and the week shows "A+1✓".

## 0.59 beta (report #6)
- **Prices per shop are visible everywhere:**
  - under each ingredient in My ingredients, and on the 💶 button in the grocery list ("⭐ 3.96 €/kg Intermarché · 4.50 €/kg Grand Frais");
  - typing "4,50 €" now works (the € used to make the price silently not save);
  - when the price you enter is for a shop that isn't the ⭐ usual one, a message says the list still uses the usual shop and how to switch.
- **Scan-added exercises follow your week:** when you replace a workout in the week by another one, exercises added for your scan move into the new workout if it doesn't already cover that issue (max 2 added per workout).
- **Train: Plan & log and Workouts merged into one page:**
  - top: the week (drag days, ＋🏃 cardio) and the selected workout;
  - below: all workouts with search, type filters, Import, From my imported history, ＋ Add workout. Tap a workout's name or Open to show it at the top;
  - removed: "This week's workouts" and "Not in your week".
- **Switch exercise during a workout** (••• › ⇄ Switch exercise):
  - similar exercises are suggested first, or search any exercise;
  - sets already done stay on the old exercise, and the remaining sets go to the new one;
  - at the end, "Update workout?" offers to keep the switch for good.
- **Cardio:** ＋🏃 on a day asks which cardio exercise and how long, then plan it (this week / every week) or ▶ Start now (today).
  - Live cardio has a big stopwatch (Start / Pause / Done fills the minutes), and you can still add other exercises.
  - Tapping a planned cardio offers Start now / Change / Remove.
- **iPhone shortcuts from the Home Screen app:** no more Safari tab opening after the timer or reminder. Swipe back to the app (or tap "◀ Shortcuts" top-left) after the shortcut runs.

## 0.58c beta
- **"Training days" supplements** (like the pre-workout) no longer appear at all, not even as optional, on days with no workout and no cardio planned or logged. Their reminders don't fire on those days either. A training day is now checked for the right week (planned workout, planned cardio, a logged session, or a workout in progress).

## 0.58b beta
- **Settings › 📖 How Body & Kitchen works** rewritten: step-by-step sections for each tab, both iPhone shortcuts (exact setup, test without the app) and a "Shortcut problems?" checklist.

## 0.58 beta (report #5)
**Already shipped in the Claude version, now on GitHub too:**
- **Home stock:** 10 closest to running out + See all (A–Z, search).
- **Units per ingredient:** ml/L, pieces, grams; the "Count in" switch; amounts like 250ml / 1.5L / 3pcs.
- **Prices:** 💶 per shop (kg / L / piece, ⭐ usual shop); pop-ups stay above the keyboard.
- **Groceries:** meals already eaten no longer count; amounts scale to the portions still to cook.
- **Receipts:** SAS GREECE → Intermarché (shops merged, aliases learned).
- **Train:**
  - kg ⇄ lb per exercise;
  - Left vs right box in Progress;
  - no pop-ups between sides or superset exercises;
  - Smith machine hip thrust visible in the Library.

**New:**
- **Text review:** shorter or removed explanations on every tab.
  - BMI info is now behind ⓘ, and the progress formulas behind "About".
  - The 🎯 targets keep only the next target (plus a short pain note).
- **Log food:** recent foods show 3 + See all.
- **Workout header:** the title on its own line, type chips below, Rename in •••, "4 R · 4 L" instead of RRRRLLLL. The workout note is shown in the edit pop-up.
- **Workouts:**
  - search (name or exercise) + type filters;
  - **Edit** opens one pop-up with name, note, type, and every exercise (sets, reps, rest, note, superset, order, remove).
- **Finish:** "Update workout?" lists what was different (sets, added or skipped exercises) and you tick what to keep. Then 🎯 Next time.
- **Rest over:** big pop-up with the next set (+ beep + vibration), also when you come back to the app.
- **Sport water:** wait picked in 5-min steps; big "Refill time" alarm.
- **Supplements:**
  - "When" list (on waking, before/after breakfast/lunch/dinner, bedtime, training…);
  - reminder in 30-min steps: in-app alert (Taken / In 30 min) + 📲 iPhone Reminder via the "B&K Reminder" shortcut.
- **Settings:**
  - step goal (custom or off);
  - Workout timer: keep the screen on during workouts, iPhone timer via "B&K Timer" (every rest / 2 min + / off), launch delay measured and corrected automatically;
  - 📖 instruction manual, including the shortcut setup.
- **Calendar:** Today button; tap the month name to jump to any date.
- **Workout colours** stay the same after reloading (G–Z included).

## 0.57 beta
- **Planned set types:** a workout can define L/R per set (e.g. RRRRLLLL or RLRL…). Live mode starts with them, and side sets are numbered per side (1R…4R, 1L…4L).
- **Alternating sides:** after R, the app goes straight to L with no rest, then continues: rest, or the next superset exercise.
- **L/R pairing for progression** works in any order (all right then all left too), and follows the weaker side.
- **Exercise notes:** ••• › Add a note. Notes show in the plan and during the workout, and a workout can have its own note under its title.
- **Starting weight:** used as the pre-filled weight until you have history.
- **Workout file import:**
  - Each exercise can list alternative names ("also"), so it uses your history name first, then the library.
  - It can carry per-set types, a starting weight, a definition (muscles and logging mode) for exercises not in the library, rest 0 inside supersets, and a workout note.
- Plyometric exercises (jump squats etc.) now have muscles (quads, glutes, calves).

## 0.56 beta
- Removed the last glute-only rule: glute exercises no longer get an extra set in building/gain phases.
- **Train › Workouts › "Import workouts (file)"** imports one or more workouts from a JSON file.
  - Supported per exercise: name, sets, reps, rest (s), superset group, progression method, tempo.
  - Supported per workout: title, type (upper/lower/full/cardio).
  - Each workout gets the next free letter. Names are matched to the library (including aliases). Unknown exercises are created as your own and listed.

## 0.55 beta
- **Workout type:** each workout is Upper, Lower, Full body or Cardio. The type is guessed from its exercises and shown as "(guessed)" until you tap one in the workout's plan. It's also shown in the Workouts list.
- **🎯 Apply to my workouts:** after importing a scan, or from the scan page, a list shows what the scan asks for and where you already work it.
  - It proposes exercises to add, aiming for each issue twice a week: upper issues go to upper or full-body days, lower issues to lower or full-body days, core/posture to any day (lower first). Never more than 2 added per workout.
  - You tick what you keep.
  - At the next scan, added exercises that are no longer needed are proposed for removal; the ones still needed stay.
- **Badges:** "➕ Added" on added exercises and 🎯 on exercises you already do that help (plan and live).
  - Tapping one shows why above the body figure: added after which scan and for what, what it helps with, and cues (soft knees for hyperextension, knees out for valgus, start with the weaker arm or leg).
- **Glute highlight removed** from exercise names everywhere.

## 0.54 beta
- **Body scans follow your routine:** when you import a report, the app asks "before or after training" (you can change it on the scan page).
- **New checks instead of "any evening scan is suspicious":**
  - the time is more than 2 h away from your previous scan,
  - one scan was before training and the other after,
  - it's a different weekday.
  - The first scan sets your routine.

## 0.53 beta
- **Set types reworked** (each one explains itself in the set-type sheet):
  - **Warm-up / feeder:** count as sets + volume, never drive progression.
  - **L / R:** ½ set each, weight of one side; progression follows the weaker side.
  - **Drop set:** part of the set above (adds volume, not an extra set), weight pre-filled at −25 %.
  - **Negative:** 1 set, ignored by progression.
  - **Partials:** type 10+5 → 1 set, partials = half volume, progression on the full reps.
  - **Myo-reps:** type 15+4+4+3 as one entry → 1 set, all reps in volume, progression on the activation reps.
  - **Top set:** progression reference.
  - **Back-off:** 1 set each, pre-filled ~12.5 % under the top set, progression follows the top set.
- **Supersets:** A → B → (C…) is one round, and the rest timer starts after the full round, using the longest rest of the group. The message no longer says "no rest".
- **Body composition (Me › Body composition):** "＋ Add a VisBody report" (PDF, or a screenshot via Claude).
  - Reads all values: weight, body fat %, fat mass, muscle, skeletal muscle, lean mass, water, visceral fat, BMR, ECW/TBW, left/right segments and posture.
  - Body fat % is also added to Other measurements.
- **Accuracy checks:**
  - It compares the scan with your scale average and the time of day.
  - It flags impossible changes between scans: fat up while weight down, lean mass moving more than weight, big muscle loss while training, body-fat % jumps.
  - It then asks for tape measurements (📏 Verify): if the tape disagrees, the scan is marked doubtful and left out of trends. You can also ignore or restore a scan by hand.
- **What to prioritise:** rule-based advice from the scan and your phase.
  - Rate of loss vs target, visceral fat, left/right differences (weaker side first).
  - Posture: forward head, rounded shoulders, anterior pelvic shift, knee hyperextension, valgus.
  - Exercise chips open the Library.
- **"🤖 Full analysis with Claude"** combines scan history, tape, scale, food/steps/sleep averages, injuries and your workouts into a summary, priorities and exercises to add.

## 0.52 beta (report #4, part 2)
- **Warm-up and feeder sets count as sets and volume** (you still carry the weight). They still don't drive progression.
- **"How was your workout?"** when you finish: tap your discomforts (profile areas ★ + common ones, or ＋ Other, which is also added to your profile). One tap = mild, two = painful.
  - Next session, exercises loading that area won't increase (mild), or go ~15 % lighter with a pain-free range (painful).
  - The 🎯 target says why. It clears once a later workout reports no discomfort there.
- **Supersets:** ••• / long-press an exercise › "Superset with the next exercise" (in a workout or live). Grouped exercises get a coloured bar and label (Superset 1 · A/B).
  - Live: no rest between A and B, the app jumps to the next exercise. The rest timer runs after the last one, then back to A.
- **Morning check-in:** the first time you open the app before 2 pm, a quick sheet asks your sleep, energy and morning supplements. It feeds today's training targets, and it can be turned off in Settings.
- **Sport water (Settings › My gym):** choose your gym (On Air, Basic-Fit, Fitness Park), tick "I have access". Defaults: 500 ml per refill, wait 30 min, ~3 kcal.
  - During a workout, 💧 Refilled counts refills, adds the water to today, shows the countdown and beeps when you can refill again.
  - The refills are logged as a 0-macro entry when you finish.
- **Running low:** the first time you open Kitchen each day, a pop-up lists ingredients running low (or that will be short by the end of the week). Tick the ones to add to the grocery list.
  - Low items are no longer added automatically. The grocery list shows the others with an "add" link.
- **Receipts:**
  - Receipt lines are remembered (✓ recognised next time, same ingredient/brand, so stock isn't split).
  - New products are looked up in Open Food Facts and saved with their barcode, so scanning the same barcode later finds the same ingredient.
  - Grocery items are ticked by their main ingredient.
- **Recipes:** the side ("Served with", e.g. rice for chicken yassa) now shows under the ingredients with the total for the whole batch, plus a final method step "Serve each portion with…".

## 0.51 beta (report #4, part 1)
- **Set types now have rules** (shown in the set-type sheet):
  - Not counted at all: warm-up and feeder sets.
  - **L / R:** ½ set each, so a left + right pair = 1 set, and only that side's volume (no ×2).
  - Drop set: ½ set, volume counted. Partial reps: ½ set, ½ volume.
  - Ignored by progression: drop, negative, partial, myo-rep and back-off sets.
  - **Top set:** the reference for progression.
  - These rules apply everywhere: live stats, weekly sets per muscle, volume charts and progression.
- **L → R automatically:** marking a set L turns the next one into R (and the reverse). "+ Add set" keeps alternating L/R, and the pair shares a number (1L, 1R, 2L…).
- **New set defaults:** a new set is pre-filled from the same set of your last workout, otherwise from the set just above.
- **Add an exercise during a workout:** results appear as you type (EN/FR, muscle, machine), like the other search bars.
- **Durations over an hour** show as 1h17min (calendar, summaries, cardio, charts).
- **Finish / edit a workout:** changing the start moves the end (duration kept). Changing the end changes the duration (start kept). Changing the minutes moves the end. Start/end can now also be edited on past sessions.
- **Supplements:** the time taken is saved and editable (time box next to each ticked supplement).
- **Crous counter:** when the week started last month, it now says "This week (since Mon 28 Sep)" and the month name, so the numbers no longer look contradictory.
- **Portions to make:** new "already have" field for portions already cooked. They're removed from cooking sessions and groceries; sides still count.
- **"I have it":** on every grocery item and pantry item, asks how much you have and puts it in home stock. This replaces the "need to buy" checkbox, which removed pantry items from the "check you have" list and added them to the grocery list (the chili-flakes problem).

## 0.50 beta
- **Exercise database v3 in the Library: 4,352 exercises** (was 967), every one a real exercise. Duplicates are merged: when two names mean the same exercise, you see the one you already use.
- **Three views:** Muscle, Equipment, Movement (49 families such as Hip Thrust / Glute Bridge, Row, Lateral Raise). New groups for Neck, Stretching & mobility and Cardio.
- **Two filters:** equipment category (Lyfta-style: Leverage machine, Sled machine, Smith machine, Band (tube), Resistance band (loop), Bosu ball, Battling rope…) and target muscle.
- **French search:** "développé couché", "fessiers poulie", "tirage vertical prise serrée", "étirement ischio" all work. Search also matches aliases and tolerates plurals, and the best matches come first.
- **Alternatives:** an exercise's info sheet lists up to 8 exercises with the same movement (same target muscle first). From a workout, **Swap** replaces the exercise in place: sets, reps and progression method are kept, and the old exercise's history stays.
- Your existing exercise names, history and workouts are unchanged.

## 0.49 beta
- **Edit a logged entry:** tap any food in Today's log to change its name, meal, time, amount or portions (with or without sides), its **ingredients** (change grams, remove, add), or the macros of a quick add / Crous meal; Delete is there too. Home stock is corrected automatically.

## 0.48 beta
- "Eaten at" time is also available when logging or modifying a **planned meal**.

## 0.47 beta
- **⚡ Quick add** in Today › Log food: log a meal with just its calories and macros (protein, carbs, fat, fibre), no ingredients. Only calories are required. Tick "Save it for next time" to get a one-tap ⚡ chip.

## 0.46 beta: progression methods
- **6 progression methods + Maintain:** Linear, Double progression, Volume (add sets), Undulating (rotates heavy 4×5 / moderate 3×10 / light 3×15 each time you do the exercise, weights from your estimated max), Pyramid 12/10/8/6 (+9% per set on compound lifts, +5% on isolation; longer rest each set) and Reverse pyramid 6/8/10/12 (−10% per set; rest shorter each set). **Tempo** (3-second lowering) is an option on any exercise and suggested on plateaus.
- **Choose per exercise, workout or phase** (exercise › workout › phase › default): long-press an exercise or a workout › Progression method, or Me › Phase › Change; each phase-plan step can have its own method. Defaults: Linear for beginners, Double progression otherwise, Maintain = no increases.
- Live workouts follow the method: number of sets, a different weight and reps per set for pyramids, and rest times.

## 0.45 beta: progression engine
- **Next-session targets for every exercise** (rule-based double progression): hit the top of your rep range on every set → the weight goes up (2.5 kg, 5 kg on heavy lower-body lifts, next dumbbell); otherwise same weight and +1 rep; two sessions under range → −10% and build back. Example: 30×10, 30×9, 32.5×7 at 3×8 → next 32.5 kg for 3×8, then 35 kg once you get 8/8/8.
- **Readiness:** low energy (≤2/5) or under 6 h of sleep today → no weight increase that day.
- **Plateau detection:** 3 sessions without progress → suggests a lighter week, a new rep range or a variation.
- Targets show in Plan & log, in each exercise card during the workout (🎯), and pre-fill the weight and reps boxes. After **Finish** (now with an energy rating), a **"Next time"** summary lists every exercise's next target.

## 0.44 beta
- **Repairs empty ingredients:** ingredients created by older versions with "(estimate)" and 0 kcal are fixed automatically when the app opens (Open Food Facts label values, or Claude with your API key); a "Find real values" button in My ingredients does it on demand. Ingredients show "(label)", "(estimated)" or "(no values)".

## 0.43 beta
- **Products are no longer linked to the wrong ingredient:** a scanned compote, juice, biscuit… is never treated as a brand of the raw fruit/ingredient anymore; when a product could be a brand of an ingredient, the app asks first. Existing wrong links are fixed automatically, and each product in My ingredients has a "Not a …" button to separate it.
- **Real nutrition values instead of empty estimates:** new ingredients from the recipe AI, "Describe your meal" and the recipe editor are first looked up in **Open Food Facts** (label values, GitHub app), then completed by Claude; no more ingredients with 0 kcal.
- **Recipes have a meal type** (breakfast, lunch, dinner, snack); in the planner, matching recipes come first with a ★.

## 0.42 beta: report #3
- **Long-press** a workout (chip or card) to edit, add exercises, rename, duplicate, add to week or **delete** it; long-press an exercise in a workout to see its muscles, move it or **delete** it.
- **Workouts** tab in Train: all your workouts with their exercises and days, ＋ Add workout, and **"From my imported history"** to rebuild workouts from your old app's sessions (exercises, usual sets and rep ranges).
- **＋ Add workout** opens an exercise picker right away (search by name, muscle or machine, tick several, add).
- Injury **warnings** are hidden behind a "⚠ Warnings" button.
- Week table: workouts not in your week are shown as letters only.
- Progress charts: rounded axes (30k, 2h30) and **tap a bar or point** to see that week's value.
- Up to 26 workouts (A–Z).

## 0.41 beta
- **＋ Add workout** in Train › Plan & log: name a new workout, add its exercises, then **Add to week** to put it on a day. Workouts can be renamed.
- Plan & log now only shows **this week's workouts**; the others are under "Show other workouts".

## 0.40 beta
- **Progress over time** (Train › Progress): 3M / 6M / Year / All with weekly **Duration**, **Volume** and **Workouts** charts, this week's value and the weekly average; each exercise's charts follow the same period.
- Prices and My ingredients now show 10 items before **See all**.

## 0.39 beta
- **Brands and products:** buying the same ingredient in another brand (e.g. two skyrs) creates a separate **product** under that ingredient, with its own name, macros and price per shop. Your recipes use the product you bought last (marked "✓ used" in My ingredients, changeable any time); home stock shows how much of each product you have; scanned barcodes are linked to their ingredient the same way. Logs keep the values of the moment, so past days don't change.

## 0.38 beta
- Prices and My ingredients show at most 20 items (bought / at home first), with **See all** pop-ups that have their own search.
- Layout fix: input boxes no longer overlap on small screens (forms, price table, ingredient list).

## 0.37 beta
- **Prices per shop:** each shop keeps its own price per kg for each ingredient (e.g. chicken at Intermarché and at your butcher); the grocery list uses the price of the shop you buy it from. Receipts save prices for their shop and add the shop if it's new.
- **Prices list is shorter:** only the ingredients you use (recipes, stock, receipts, your own), with the other shops' prices shown underneath; **See all** opens every ingredient with a search bar.

## 0.36 beta
- **🧾 Add a receipt** (Groceries): pick a PDF receipt (e.g. Intermarché e-receipt) or a photo of any receipt (butcher, African shop…). The app lists every item with its weight and price, matched to your ingredients; you check the matches, and the ticked items go into your **home stock**, update the **price per kg** and the **shop**, and are ticked on this week's grocery list. Photos need Claude (claude.ai or your API key); PDF receipts also work offline with a simpler reader.

## 0.35 beta
- **Scan or search products in Kitchen:** "📷 Add from a supermarket product / barcode" in Kitchen › My recipes adds the product to your ingredients, and to the recipe you're editing (with its serving size). Works in the GitHub app (the claude.ai preview can't reach Open Food Facts).
- **New ingredients are created from your recipes:** typing an ingredient that doesn't exist yet no longer blocks saving: the app creates it (values estimated by Claude / your API key, or typed from the packet without AI) and marks it "estimated".
- **My ingredients** now lists every ingredient you added, imported or used in a recipe, with its values per 100 g, how many recipes use it, a search bar and **Edit** for your own ingredients.

## 0.34 beta
- **Meal prep schedule:** new default **Sunday → Sunday–Wednesday, Thursday → Thursday–Saturday** (fresher food: 3 days max in the fridge). The old Sunday + Wednesday split is still available as a choice. "Plan my week" follows the chosen schedule.

## 0.33 beta
- **Search everywhere works the same way:** type several words in any order, accents and capitals don't matter. Train › Progress now has a search bar for your exercises (by name, muscle or equipment, e.g. "leg curl", "hamstring", "machine abduction"); the Library and My recipes search also look at muscles/equipment and ingredients.
- **Deload reminder:** weeks of training now count from your last deload or your last break of 2+ weeks (imported history from long ago no longer triggers it).

## 0.32 beta: home stock gauges
- **Two gauges per ingredient in Home stock:** the dark bar is what you have **now** (it only goes down when you log a meal); the light bar on top is what will be left **at the end of the week** if you eat the meals still planned and not yet logged. The light bar turns red, with a message, when the week's plan would leave you almost empty or short ("buy at least …").
- **Already at home:** untick an item to put it back on the grocery list (1 pack, marked "added by you" with an undo).

## 0.31 beta: exercise library + workout history import
- **124 new exercises:** every exercise from the imported history (Lever machines, Sled 45°, Smith, cable variants…), more machines with their free versions (e.g. Lever Standing Calf Raise / Calf Raise), and cable attachments and grips: Cable Seated Row (V-bar, wide bar, rope, single handle, underhand, MAG), Lat Pulldown (wide, normal, close V-bar, underhand, neutral wide, one arm, rope), Straight-Arm Pulldown, Triceps Pushdown and Cable Biceps Curl variants. Each one has its own muscles.
- **Import workout history** (⚙︎ Settings): add past workouts from a CSV export (Lyfta, Hevy, Strong…). Workouts are added to your data, never replaced; importing the same file again skips what's already there. Set types (warm-up, drop, left/right, negative, partial), timed holds and cardio are kept; kg or lb is asked. Imported workouts appear in the Calendar (grey "H") with their original title, and in your progress charts. A **Remove imported workouts** button undoes an import (your own workouts are kept).

## 0.30 beta: report #2, part 2
- **Move workouts in your week:** long-press a day in the Plan & log week table and drag it onto another day (or release to get a "Move to…" menu). Two workouts switch places; a workout dropped on a rest day moves there. Each change asks: *this week only* or *every week*.
- **Rest rules:** max 2 workouts in a row for a plan of 4 days or fewer, max 3 for 5–6 days, never 7 days. If a move or an addition breaks the rule, the workout goes to the next day that respects it, and the app tells you where.
- **Routines not in your week** (e.g. created from the Library) are listed under the table: tap one to add it to a day. Adding to a rest day turns an x-day plan into x+1 days; adding onto a workout day replaces it.
- **Shopping mode** in Groceries: a big tickable list by shop and aisle, works offline in the store; ticked items go into your home stock. "Share list" still sends the text version.

## 0.29 beta: report #2, part 1
- **New profiles:** male body figure until the profile is set; My recipes starts empty (breakfasts and snacks are in Discover); the phase pill shows **＋ Set up** until the setup is done.
- **Calendar** is now its own tab (6 tabs): tap a day for the workout done, planned, missed or rest, the cardio, the meals logged with their totals, supplements and habits.
- **Cardio add-ons:** add a 25-min cardio session to any day from the week table (this week only or every week); it doesn't count as a workout day. Today shows it in the afternoon with ▶ Start.
- **Save as…** on a logged meal: save it as a quick meal or as a **recipe** in My recipes (AI estimates become ingredients).
- **✨ Estimate from a description** in the new-recipe form (Claude, your API key or the offline estimator).
- **Planner:** "＋ Add recipes…" option, and buttons to Discover or log a recipe when you have none.
- **Library:** ＋ New exercise button next to the search; the selection bar stays pinned at the top.
- **Timers:** a beep on each of the last 3 seconds of rest and countdown, louder sounds, and a message when you come back to the app after the rest ended.
- **Live workout:** totals update as you type; the rest timer no longer hides "Add an exercise".
- **Decimals** everywhere, and commas are accepted (62,5).
- "Saved on this device" no longer shown on every page.

## 0.28 beta: report #1, part 2
- **Planned meals ↔ log:** in Today, choose 📋 *Planned meal* (one tap logs today's breakfast/lunch/dinner/snack from your planner, marked ✓), ✎ *Modify planned* (edit the portion's ingredients, or describe the change and let Claude / the offline estimator apply it) or ＋ *Another meal* (the usual form).
- **Home stock:** what you have at home, with a gauge per ingredient. Logging meals uses it up; ticking items as bought adds the real pack (1 kg rice, 6 eggs…). It carries over from week to week. Pack sizes and alert levels are editable.
- **Grocery list in real packs:** needed this week minus what you have, rounded up to packs; low-stock items are added automatically with an alert; **⬇ Generate list** shares a checklist (Notes, Messages…).
- **Exercise library** (Train › Library): all exercises by muscle group or equipment, search, anatomy pop-up, tick several to add them to a day or **create a new routine**.
- **Caffeine and bedtime:** set your usual bedtime in ⚙︎; ticking the pre-workout or adding a coffee less than 6 h before bed shows a warning.
- **Today adapts to the time:** supplements first in the morning, today's workout card in the afternoon, a day summary in the evening.

## 0.27 beta: first beta report (Thursday)
- **Settings (⚙︎)** at the top right of Today and Me: appearance, profile & body data, AI key, setup and backup moved there.
- **Appearance:** System / Light / Dark / Auto by time (dark 20:00–7:00), and 5 colour palettes (Plum, Ocean, Forest, Sunset, Rose), each with a light and dark version.
- **Kitchen › My recipes:** new recipe, ingredients and prices now come first; the list shows your 5 latest recipes with a **See all** pop-up (with search).
- **Shops:** add your own shops (e.g. halal butcher), choose where you buy each ingredient and its real price; the grocery list is split by shop with a subtotal each.
- **Meal time:** "Eaten at" time when logging food, shown in the log.
- **Workouts:** start and end times saved (editable when finishing) and shown in the Calendar.
- **Supplements:** amount per dose for each ingredient (caffeine, magnesium, vitamin D…), daily totals across all products, warnings above safe maximums, and a coffee/tea counter for caffeine.

## 0.26
- Fixed the API key Save button; every button in the app checked for the same error.

## 0.25
- "Describe your meal" in the GitHub app: your own Anthropic API key, or a free offline estimator.

## 0.24
- Fibre as a 4th macro and in the nutrition score; male figure front/side shoulder split; AI meal description (claude.ai).

## 0.23
- Medical conditions in setup, adaptive maintenance from real logs, doctor-guided targets.

## 0.22
- Phase plan (order, durations, targets, timeline, calendar band); Weight gain and Mini-cut phases.

## 0.21
- Private beta: passcode screen and hidden from search engines.

## 0.20
- In-app confirmation dialogs (Discard / Finish fixed in claude.ai); Finish saves filled sets.

## 0.19
- Live workout stats sheet (gauges, muscles, radar).

## 0.18
- Live workout mode: timer, rest timers with suggestions, set types, PREVIOUS column, menu (photo, notes, share, discard).

## 0.17
- Crous meals (6-point system, pastry, bread, drink) with their own counter.

## 0.16
- Supplements & medication tracker with interaction checks; spoons/pieces/cans units; pantry section; alloco, attiéké, tilapia.

## 0.15
- Recipe import/export; Better Than Takeout conversion; Discover search.

## 0.14
- Setup questionnaire, generated workout programs (preview), recipe bank (36 recipes) and "Plan my week".

## 0.13 and earlier
- Supermarket search and barcodes (Open Food Facts), meals and saved meals, workout calendar, exercise library (wger), editing exercises, anatomical muscle maps, measurements, nutrition score, progress charts, meal prep, groceries, first release.
