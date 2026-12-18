# AI notebooks for Help › Ask AI

The modules' Help › Ask AI menu reads `notebooks.json` to find the AI notebook (Gemini Notebook, formerly NotebookLM)
to open. Edit it here to add or replace a notebook: the modules pick it up the next time they start, with no new build.

One object per module (`ccn`, `cca`, `ccm`, `ccsb`, …), each a set of keys and public notebook links (`https://` only):

- `rules`: the game's rules notebook.
- `rules.<format>`: a notebook for one format or variant, used in its place when such a game is open: `rules.epic`,
  `rules.gb` (Grand Battles), `rules.solo-cdg`, `rules.solo-po3`, or a narrower key such as `rules.epic4` or
  `rules.gb-mcg`. The nearest key given wins, then `rules`.
- `module`: the notebook about using the module.

A notebook must be shared publicly ("Anyone with the link") for players to open it.
