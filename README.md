# Hocus Pocket

Hocus Pocket is an open pocket console that you build yourself, on an ESP32-S3, and a way of making games for it with an AI agent. One JavaScript file is the game. It plays in a browser as it is, and the starter's compiler turns the same file into C for the console.

Today there is a starter with three sample games, Scarf Trick, Curtain Call and Encore, which pass its tests. The firmware builds for two boards, the LCDWIKI ES3N28P and the ESP32-S3 DevKitC. It was first flashed to an ES3N28P on 5 December 2026, where its menu and Scarf Trick played as they do in the emulator; the DevKitC has not run it yet. The case files, the wiring guide and the parts list have not been brought into the starter's hardware folder. The [arcade](https://github.com/hocuspocket/arcade) adds eight games about UK tax and accounting, under CC BY-NC 4.0. The portal, [hocuspocket.com](https://hocuspocket.com), plays all eleven in the browser and installs the starter's latest firmware release over USB. There is no console for sale.

## Make a game

1. Fork the [ESP32-S3 starter](https://github.com/hocuspocket/starter-esp32-s3). Your game lives there, beside the tools that build it.
2. Ask your agent for a game. Point it at [AGENTS.md](https://github.com/hocuspocket/starter-esp32-s3/blob/main/AGENTS.md) and the [Spellbook](https://github.com/hocuspocket/starter-esp32-s3/blob/main/spellbook/SPELLBOOK.md), which describes the console and the small part of JavaScript it accepts. You can write the game by hand too.
3. Play it in the browser. The [starter README](https://github.com/hocuspocket/starter-esp32-s3/blob/main/README.md) says how to run it on your own machine. `npm test` checks that the game compiles and that a recording of its play gives the same result in JavaScript, in C and in a real browser. Then look at it yourself, because a test cannot tell whether a game is any good.
4. Put it on a console. The [firmware guide](https://github.com/hocuspocket/starter-esp32-s3/blob/main/docs/BUILDING-FIRMWARE.md) covers building and flashing over USB. The build works today, and the starter has run on an ES3N28P; the DevKitC is still to try. [hocuspocket.com/install](https://hocuspocket.com/install/) installs the starter's latest release from Chrome or Edge, after checking every file in the browser; nobody has tried that on a real board yet either.
5. Share your repository. Choose your game's licence first. The catalogue will take a listing as a pull request that a maintainer reads and merges. It is not open yet. The starter's `publish.yml` publishes a fork's playable page and firmware on GitHub Pages; no fork has run it yet.

## Where everything lives

- [starter-esp32-s3](https://github.com/hocuspocket/starter-esp32-s3): fork this to make a game, play it on your own machine and build firmware.
- [arcade](https://github.com/hocuspocket/arcade): eight games about UK tax and accounting by socreative and komsky, with their console cartridges, art and music.
- [catalogue](https://github.com/hocuspocket/catalogue): empty today. It will hold reviewed links to repositories with games, resources and mocks, and the checks a listing has to pass.
- [portal](https://github.com/hocuspocket/portal): the code of [hocuspocket.com](https://hocuspocket.com), which plays each game from its repository at a pinned commit and installs the console's firmware over USB. It hosts no game. Listings from other people are not open yet.
- [hocuspocket](https://github.com/hocuspocket/hocuspocket): this repository. It explains the project and points to the others.

One private repository, `infrastructure`, holds the machine setup and the secrets. How the project is run is described in public, and only the credentials stay private.

## Made with AI

We are proud to build Hocus Pocket with AI. Models write a great deal of the code, the documents and the games. People decide what gets made, test it and answer for it.

Every game says what made it, under `made_with` in its `cart.json`. [CREDITS.md](https://github.com/hocuspocket/starter-esp32-s3/blob/main/CREDITS.md) lists the people and the models. Commits keep the co-author line the tool adds.

## Licences

| What | Licence |
|---|---|
| Project code, except the portal and the sample games | Apache-2.0 |
| The portal | AGPL-3.0 |
| Hardware files | CERN-OHL-W v2 |
| Documents outside the hardware folder | CC BY 4.0 |
| The starter's sample games | MIT-0 |
| The arcade's games, their art and music | CC BY-NC 4.0 |
| Your game | Your choice |

The [starter README](https://github.com/hocuspocket/starter-esp32-s3/blob/main/README.md) has the detail. The name and the logo have their own [rules](https://github.com/hocuspocket/starter-esp32-s3/blob/main/TRADEMARKS.md).

## Security

Report a security problem privately through this repository's Security tab. Do not put the details in a public issue.
