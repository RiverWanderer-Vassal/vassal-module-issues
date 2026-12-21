# Vassal module issues: bug reports and requests

This is where to report problems with, and ask for changes to, Mark Benson's Vassal modules:

- Commands & Colors: Napoleonics UE, Ancients UE, Medieval UE and Samurai Battles UE (the **Ultimate Edition**
  modules for GMT Games' Commands & Colors series)
- The Weimar Republic Extended Edition (built on Joel Toppen's original Vassal module)
- Waterloo 200 (Vento Nuovo Games' game of the battle of 18 June 1815)
- Fleet Series (Victory Games' 2nd Fleet first, then the other Fleet games)
- Here I Stand (Six-power card-driven game of the Reformation, 1517-1555)
- The Napoleonic Wars (Two to five player card-driven game of the Napoleonic Wars, 1805-1815)
- Liberté (The French Revolution, 1789 to 1799, for 3 to 6 players)

**Report from the module:** each module's **Help › Report an issue…** sends the report for you, with the details
filled in and the module's own game files (the game log replays the game exactly, which is usually all it takes to
find the fault). No GitHub account is needed, and you get a link to follow the issue here. If the module won't open,
[this page](https://dice.commandsandcolors.workers.dev/report) takes a text-only report.

Issues are opened only by the modules (Mark, 13 Dec 2026): there are no forms here, only the modules' files can be
attached, and comments are limited to the maintainers. Anyone can read every report.

## Categories
Every report carries readable categories, so you can list one module's or one game's reports:
**mod:** the module (e.g. *mod: Weimar Republic XE*), **vendor:** the game's publisher, **designer:** the game's
designer, and **series:** where the game belongs to one (e.g. *series: Commands & Colors*). Click a category on any
issue to see all the reports in it.

This repository holds issues and module releases only; the modules' code is kept elsewhere. The older (non-UE)
C&C modules have their own repositories: [ccnapoleonics](https://github.com/RiverWanderer-Vassal/ccnapoleonics),
[ccnapoleonicsEpic](https://github.com/RiverWanderer-Vassal/ccnapoleonicsEpic) and
[congressofvienna](https://github.com/RiverWanderer-Vassal/congressofvienna).

## What happens to a report

1. **needs-triage**: new; the game log is replayed to reproduce it.
2. **confirmed**: reproduced. The fix is made in the module's code repository and the issue here is closed by
   that fix (or the issue is moved there, when the details are best kept with the code).
3. **vassal-engine**: the fault is in VASSAL itself, not the module. It is forwarded to
   [vassalengine/vassal](https://github.com/vassalengine/vassal/issues) with a minimal example, and linked here.
4. **not-a-bug** / **duplicate**: works as the rules say, or already reported (linked).

Rules questions and requests go the same way: choose **A rules question, or something you would like added or
changed** in the module's report window. Please quote the rule book, card or FAQ.

A report without the game files gets the **needs-files** label and a note asking for them; the label comes off by
itself once a file is attached.

## Forwarding a VASSAL fault
When triage shows the fault is in VASSAL itself, not the module:
1. Reproduce it in the smallest case possible, ideally without the UE module's custom code.
2. Open an issue at [vassalengine/vassal](https://github.com/vassalengine/vassal/issues) with the VASSAL version,
   operating system and Java version, the steps, and the minimal example (log or saved game).
3. Link it here, label this issue **vassal-engine**, and keep it open until VASSAL has a fix or a workaround.

<!-- >>> cc-ue-core workflow (synced by cc-ue-core tools/align-repo.sh) -->
## Workflow
Changes to this repository follow the UE git workflow in `RiverWanderer-Vassal/cc-ue-core` `docs/workflow.md` (a branch and pull request per change, squash-merged). This repository holds issues and forms only: no code.
<!-- <<< cc-ue-core workflow -->

---
Commands & Colors: Napoleonics, Ancients, Medieval and Samurai Battles are designed by Richard Borg and published by
GMT Games, LLC; The Weimar Republic is designed by Gunnar Holmbäck and published by GMT Games, LLC. Game material
© GMT Games, LLC, used under GMT's terms for electronic versions. The modules are unofficial: not GMT products and
not endorsed by GMT Games or the designers. The Weimar Republic Extended Edition extends Joel Toppen's original Vassal
module. Waterloo 200 is designed by Emanuele Santandrea and published by Vento Nuovo Games; game material © Vento Nuovo
Games, and that module is unofficial, not endorsed by Vento Nuovo Games. Modules © 2026 Mark Benson, all rights reserved.
