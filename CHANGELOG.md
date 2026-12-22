# Changelog

Every release is also on [GitHub Releases](https://github.com/poisons77/cc-pace/releases) and on npm
as [`claude-code-pace`](https://www.npmjs.com/package/claude-code-pace).

## 0.8.0 - 2026-12-22

**New**

- An account with a free weekly reset waiting, noted in cc-account with `offer add`, is used up to 99%
  before rotation leaves it, whatever its weekly bar. The reset gives the week back, so what the bar
  kept aside was lost. Its 5-hour bar still counts, and the weekly bar is back once the reset is taken.

## 0.7.2 - 2026-12-21

**Fixed**

- After a switch back to an account by hand, rotation could file the account just left (spent at
  100%) as the one now active, move away from it, and pick the spent account as the fresh one. A
  session whose last reply came before the switch is now read as the account before it.

## 0.7.1 - 2026-12-04

**Changed**

- Installed once with `npm install -g claude-code-pace`, run as `cc-pace`: `--setup` prints that
  command instead of `npx -y claude-code-pace`, which could keep running an old cached copy.
- The README says how to update.

**Fixed**

- Rotation kept switching away from an account whose weekly use had dropped (98% to 12%), because
  idle sessions kept repeating the old 98% every minute. Every session now decides on one shared
  reading per account, and only a new reply moves it - down as well as up. A weekly reset is taken
  as soon as a session reads it, including in the first two minutes after a switch, and a session
  still talking to another account updates that account's reading instead of dropping it.
- On Windows, every account switch and every `onThreshold` command flashed a console window for a
  moment. They now run without any window.
- A turn stopped on a usage limit now marks that account at 100% for that window, so rotation
  moves on instead of keeping it as the account with room.

## 0.7.0 - 2026-11-13

**New**

- One account can have limits of its own. `perAccount` in the rotation config overrides the shared
  `buckets` for that account, field by field; every other account keeps the shared limits. The
  account is left at its own limit and ranked by the room under it. cc-account's settings menu sets
  it.

**Fixed**

- Rotation no longer forgets the other accounts. Every open session writes the same state file, and
  a session reading it mid-write took it as empty and saved an empty one over it, so accounts last
  seen spent ranked as fresh. The file is now replaced whole, and one that cannot be read is left
  alone.

## 0.6.0 - 2026-11-10

**Fixed**

- On Windows, copies of cc-pace no longer pile up. Claude Code cancels a statusline render by
  killing the Git Bash that runs it, and a kill that lands while bash is starting node leaves that
  node paused forever, before cc-pace has run a line: ~4 MB each, 109 of them in six days on one
  machine. Once an hour a render now closes such copies in the background - one paused thread, no
  CPU ever used, over a minute old, parent gone. `"reapStuck": false` turns it off. The cause is
  in Claude Code: [anthropics/claude-code#98976](https://github.com/anthropics/claude-code/issues/98976).
- A time a week or more away carries the day of the month - `Sat 14 16:15` - so it never reads as
  this week's. A pool forecast played across a whole window, or `eta: "always"`, lands there.

## 0.5.1 - 2026-11-06

- The README describes how rotation stops to ask, with both status lines.
- This changelog.

## 0.5.0 - 2026-11-06

Rotation no longer trusts a stale session, and stops to ask instead of guessing.

**Fixed**

- A session left idle since a switch keeps rendering the account it last spoke to. Its numbers
  were filed under the live account, which could flee an account that was not spent and save it as
  about to refill - so it later ranked as a fresh week and was switched into while nearly spent. A
  reading outside the live account's own saved window that falls in another account's saved window
  is now recognised as that account's, and decides nothing.
- A saved window's use never goes down: a lower reading of the same window is a stale payload.
- A reading whose reset has already passed is no longer saved.

**New**

- After a switch, the first reading of the new account is checked. Already over its bar, rotation
  stops instead of moving on, and the line shows `! work already at 99% · pick an account` until you
  switch by hand.
- `askIfUnreadSecs`: stop and ask instead of switching into an account last read longer ago than
  this, or never. Off by default.
- The question is published as `ask` in the state file; cc-account 0.5.0 shows it in red in every
  session.
- `rotate.log` records each stop as an `ask` line.

## 0.4.1 - 2026-11-03

- One depletion time per window: when the last hour's rate hits 100% before the reset, its time
  replaces the averaged ETA beside the ratio (`2.76x today 16:18`) instead of a second alert at the
  end of the line.
- The standalone `Week 3h13m to 100% (16:18)` appears only when that window is not on the line, and
  sits right after the limits by default.

## 0.4.0 - 2026-11-01

- Chain an existing statusline: set `chain` in the config and its output joins the line.
- Shorter line: `Pool:` merges the session's share and the pool outlook, `Cache:` merges context %
  and the cold-cache warning; `Week`, `med+`, and the hours without quota as `-34h`.
- Pool forecast: the rate eases from the week's average onto the tracked hours instead of jumping,
  and the hour tracking starts in now counts.

## 0.3.0 - 2026-11-01

- With accounts in rotation, `Pool` is one instruction: green `↑40%` to push, red
  `↓22% stop Fri 17:45 +37h` to ease off, with when every account runs dry and for how long.
- The forecast measures what the pool burns per hour of work and learns which hours of the day you
  work from Claude Code's prompt history (timestamps only).
- `Pool: 35% ...` opens with this session's share of the last hour's spend; `Cache: 42% cold in
  12m (270k)` joins how full the conversation is with the cold-cache warning. The segment names
  `share` and `memory` keep working.
- A heavy start to the week shows its ratio at once: it appears once 5% of the window has elapsed
  or 5% has been used.
- Published from a version tag through npm trusted publishing, with provenance.

## 0.2.0 - 2026-11-01

- Recent burn warning: `Weekly 1h7m to 100% (22:13)`, from the last hour, shown only when it hits
  100% before the reset.
- Over budget, the model, its settings and each model's share of the spend follow the ratio.
- Cache warning: `cache cold in 12m (270k)`.
- Memory: how full this conversation is.
- This chat: this session's share of what all open sessions spent in the last hour.
- `! config` when the config file cannot be read.
- Account rotation with cc-account: skips logins about to stop refreshing, drains the account whose
  weekly reset would waste the most quota first, and forecasts whether the accounts together last.
- `--setup` adds `refreshInterval: 60`, so the line keeps time while you are idle.
- Windows limited to one model are hidden unless `showModelWindows` is on.
- The pace ratio appears once 5% of a window has elapsed.
- `git status` runs with `--no-optional-locks`, so it never takes `index.lock` from Claude Code.

## 0.1.1 - 2026-07-26

- `--demo` works from the installed package: its payload ships in `src/`.

## 0.1.0 - 2026-07-26

- First release: usage limits, burn pace and projected depletion per window, and git state, in one
  line read from the statusline payload. No network, no dependencies.
