# What a post may say

Every claim a post, a release note or a reply makes about Hocus Pocket is on this list, with the file or page that proves it. If a claim is not here, it does not go out. Add it here first, with its source, in a change the owner approves.

`node press/check-draft.js <draft>` refuses a draft with a number or a name that is not on this page (see the end).

Sources are files in the starter, [hocuspocket/starter-esp32-s3](https://github.com/hocuspocket/starter-esp32-s3), at release v0.3.1 (commit `2fc6cdea7fd6`), unless another repository is named. Checked on 2026-12-05.

## The console

| Claim | Source |
| --- | --- |
| Hocus Pocket is an open pocket console that you build yourself, on an ESP32-S3. | front door `README.md` |
| The screen is 320 by 240, with 256 colours from a palette. | `README.md`, the console table |
| It runs at 60 ticks a second, and has no other clock. | `README.md` |
| Sound is four chip channels and one music stream. | `README.md` |
| There are ten buttons: a D-pad, A, B, C, D, Start and Select. | `README.md` |
| A cartridge has 256 bytes to save in. | `README.md` |
| Games use whole numbers only, with 24.8 fixed point for positions. | `README.md` |
| The chip is an ESP32-S3 with 16 MB of flash and 8 MB of PSRAM. | `README.md`; `firmware/sdkconfig.defaults` |
| The firmware builds for two boards: the LCDWIKI ES3N28P and the ESP32-S3 DevKitC. | front door `README.md`; `docs/BUILDING-FIRMWARE.md` |
| The firmware image is 0.74 MB for the ES3N28P and 0.58 MB for the DevKitC. | `docs/BUILDING-FIRMWARE.md` |
| The starter was first flashed to a board, an ES3N28P, on 5 December 2026. Its menu, Scarf Trick's title and Scarf Trick's whole recording matched the emulator there. | `README.md`, status; `docs/BUILDING-FIRMWARE.md` |

## Making a game

| Claim | Source |
| --- | --- |
| A game is one JavaScript file. It plays in a browser as it is, and the starter's compiler turns the same file into C for the console. | front door `README.md` |
| A recording of the same button presses gives the same frames in the browser and on the console, and the tests hold every game to that. | `README.md` |
| You make a game by forking the starter and asking an AI agent, or by writing it by hand. | front door `README.md` |
| The Spellbook describes the whole console to an AI agent, and `AGENTS.md` tells an agent how to work in the starter. | `spellbook/SPELLBOOK.md`; `AGENTS.md` |
| `npm test` checks that a game compiles and that its recording gives the same result in JavaScript, in C and in a real browser. | front door `README.md` |
| `tools/clip.js` makes a game's video, GIF and posters from its recording, and the same recording gives the same files. | starter `tools/clip.js`, `tools/clip-check.js` |
| An agent can use the starter's tools over MCP: compile, replay, shot, tape and check. | starter `tools/mcp.js`, `tools/mcp-check.js` |

## The games

| Claim | Source |
| --- | --- |
| The starter has three sample games: Scarf Trick, Curtain Call and Encore. | `README.md` |
| Scarf Trick: the rabbit runs, the scarf follows. | `games/scarf-trick/cart.json` |
| Curtain Call: bring down the whole silk wall. | `games/curtain-call/cart.json` |
| Encore: chain the silks, wall after wall. It is Curtain Call with a chain bonus and a new shape for every wall. | `games/encore/cart.json`; `README.md` |
| Scarf Trick was written by Claude (Anthropic) in Claude Code, directed by komsky. | `CREDITS.md` |
| Curtain Call was written by Claude Sonnet (Anthropic) in Claude Code, in one pass, from the Spellbook alone, as the first test of that document. | `CREDITS.md` |
| Encore's chain bonus, wall shapes and blue curtain were made by Claude Opus (Anthropic) in Claude Code, directed by komsky; the rest is Curtain Call's. | `CREDITS.md` |
| The sample games are under MIT-0. | front door `README.md` |

## The arcade

Sources here are files in [hocuspocket/arcade](https://github.com/hocuspocket/arcade) at commit `fe46d33bd3fd`.

| Claim | Source |
| --- | --- |
| The arcade has eight games about UK tax and accounting: Red Tape, Paper Storm, Mileage Allowance, Tax Patrol, Final Demand, Shoebox, Ledger-on-Sea and Goal Seek. | `README.md`; `hocus.json` |
| The arcade's games, their art and their music are under CC BY-NC 4.0. | `LICENSE`; `NOTICE` |
| hocuspocket.com plays all eleven games: three from the starter and eight from the arcade. | portal `games.json`; hocuspocket.com |
| The arcade's firmware has all eight of its games in C, one cartridge slot each. Red Tape played its four seasons through on an ES3N28P on 5 December 2026, with its story paintings, read from the console's SD card. | `firmware/README.md`; `docs/PORTS.md`, 01; both at commit `caed43ebe559` |
| Red Tape: Tally Marsh against the tax office. A brawler, by socreative. | `games/red-tape/cart.json`; `README.md` |
| Paper Storm: fly a tax drone over London, file the schemes. A vertical shooter, by socreative. | `games/paper-storm/cart.json`; `README.md` |
| Mileage Allowance: top-down racing against the tax fleet, by komsky. | `games/mileage/cart.json` |
| Tax Patrol: fly the lakes and collect the tax returns, by socreative. | `games/tax-patrol/cart.json` |
| Final Demand: fight HMRC's escalation letters, one by one. A one-on-one fighting game with original fighters and bloodless finishers, by komsky and socreative. | `games/final-demand/cart.json`; `README.md` |
| Shoebox: Self Assessment, one receipt at a time. A maze game, by socreative and komsky. | `games/shoebox/cart.json`; `README.md` |
| Ledger-on-Sea: nothing to declare. An open seaside town to drive round in 3D, by socreative. | `games/ledger-on-sea/cart.json`; `README.md` |
| Goal Seek: six-a-side football against the schemes, by socreative. | `games/goal-seek/cart.json` |
| All eight were written by Claude (Anthropic) in Claude Code. | each `cart.json`, `made_with` |
| Final Demand also used Codex (OpenAI), including its image generation tool, and Nano Banana Pro (Google) for some of its paintings. | `games/final-demand/cart.json` |
| Red Tape's key art and story paintings were made with Nano Banana Pro (Google). | `games/red-tape/cart.json` |
| Paper Storm's painted bosses, drone and schemes were made with the Nano Banana image model (Google), through Higgsfield. | `games/paper-storm/cart.json` |
| The music of Red Tape, Paper Storm, Tax Patrol and Shoebox was made with Suno. | each `cart.json`, `music`; `NOTICE` |
| Final Demand's score was synthesised offline by a script in the repository, with no samples. | `games/final-demand/cart.json`, `music` |

## Made with AI

| Claim | Source |
| --- | --- |
| We are proud to build Hocus Pocket with AI. Models write a great deal of the code, the documents and the games. People decide what gets made, test it and answer for it. | front door `README.md` |
| Every game says what made it, under `made_with` in its `cart.json`. | front door `README.md` |
| The replay, tape and picture tools, the starter standard, `AGENTS.md` and the Spellbook were written by Claude (Anthropic) in Claude Code. | `CREDITS.md` |
| The security policy, the maintainers file, the issue forms and the pull request template were written by GPT-6 Astra (OpenAI) in Codex, briefed and checked by Claude. | `CREDITS.md` |
| The console's engine was written before the repository began, by graemejob, komsky and socreative. | `CREDITS.md` |

People are named only as `CREDITS.md` names them, by handle, and only for the part it credits them with. Each person decides how they are named; until they have, the handle stands in (`CREDITS.md`).

## The portal

| Claim | Source |
| --- | --- |
| hocuspocket.com plays each game straight from its repository on GitHub, at a pinned commit, and keeps no copy. | portal `README.md`; [hocuspocket.com](https://hocuspocket.com) |
| Your browser checks every file of a game against its SHA-256 before a sealed player, with no network, runs it. | portal `README.md`; hocuspocket.com |
| hocuspocket.com/install installs the console's firmware from Chrome or Edge over USB, for the ES3N28P and the DevKitC. | portal `README.md`; hocuspocket.com/install |
| Before the installer gets a firmware file, your browser checks its SHA-256, and a changed file is refused. | portal `README.md`, `tools/check-site.js` |
| The starter's first release is v0.1.1. Its firmware was built on GitHub's own machines and signed there, with an attestation that names the commit. | starter release v0.1.1; `.github/workflows/firmware.yml` |
| The portal's code is under AGPL-3.0. | front door `README.md`; portal `LICENSE` |

## Licences

| Claim | Source |
| --- | --- |
| Project code, except the portal and the sample games, is under Apache-2.0. | front door `README.md` |
| Hardware files are under CERN-OHL-W v2. | front door `README.md` |
| Documents outside the hardware folder are under CC BY 4.0. | front door `README.md` |
| Your game's licence is your choice. | front door `README.md` |

## Not yet, said plainly

A post may say these are not done. It may not say or suggest that they are.

| Not yet | Source |
| --- | --- |
| The starter has not run on the ESP32-S3 DevKitC yet. | `README.md`, status |
| There is no console for sale, and no price. | front door `README.md` |
| The case files, the wiring guide and the parts list are not in the starter yet. | front door `README.md` |
| Nobody has installed the firmware from hocuspocket.com/install on a real board yet. | front door `README.md`; hocuspocket.com/install |
| The catalogue does not take listings yet. | front door `README.md` |
| The console's actual size is not recorded. | portal front page |

## Never

- **The owner's employer**, by name, logo, product, building, lanyard, screen or voice. Rendered clips cannot show it; filmed ones are checked by the scrub gate and by the owner before they go.
- **A person's face or name** that is not on this page, and no one's private details.
- **Other handhelds** run down or compared unkindly. Name one only to credit it.
- **A date** for anything not yet done, a price, a sales figure, a number of users or a quote nobody gave.

## For the check

These terms are used in posts in their ordinary sense: Hocus Pocket, GitHub, Pages, MCP, Bluesky, Mastodon, YouTube, LinkedIn, British, English, ESP32, USB, SD, LCD, JSON, PNG, GIF, MP4, API, AI, C.
