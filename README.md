# Vassal module issues: bug reports and requests

This is where to report problems with, and ask for changes to, Mark Benson's Vassal modules:

- Commands & Colors: Napoleonics UE, Ancients UE, Medieval UE and Samurai Battles UE (the **Ultimate Edition**
  modules for GMT Games' Commands & Colors series)
- The Weimar Republic Extended Edition (built on Joel Toppen's original Vassal module)
- Waterloo 200 (Vento Nuovo Games' game of the battle of 18 June 1815)
- Fleet Series (Victory Games' 2nd Fleet first, then the other Fleet games)
- Here I Stand (Six-power card-driven game of the Reformation, 1517-1555)

**[Report a problem](../../issues/new/choose)**: pick **Commands & Colors UE** for those modules, or **Other modules** for the rest; choose your module in the form. No GitHub account is needed: each module's
**Report an issue** in its Help menu sends the report for you, with the details filled in. Please attach the game log
the module names: it replays the game exactly, which is usually all it takes to find the fault.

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

## Training the computer opponent
Playing against the computer with **Training mode** ticked, you can comment on its moves; **Send training report…** then opens the *Training report* form here with your comments filled in. These carry the label **training** and stay apart from bug reports: each comment is replayed in the exact position and becomes a test the computer must pass (**to-review** → **case-added** → **bot-fixed**; **disagree** when we think its move stands, **data-only** when there is nothing to fix). A training report holds no player names and no chat; sending one makes that game public training data.

Rules questions and requests use the *Rules question or request* form. Please quote the rule book, card or FAQ.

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
