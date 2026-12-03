# How Hocus Pocket sounds

This is how the project writes in public: posts, release notes, replies, video captions. It is drawn from what the project has already written, mostly the front door `README.md`, `AGENTS.md` and the starter's `CREDITS.md`. What a post may claim is in [FACTS.md](FACTS.md).

## The rules

1. **Plain British English.** Short sentences, active voice, ordinary words. "Colour", "licence" as a noun, "behaviour".
2. **Say what it does, then stop.** One fact per sentence. No sales language: nothing is "revolutionary", "seamless", "game-changing" or "the future of" anything.
3. **Proud of the AI work, by name.** Say which model and which tool made a thing, as a credit: "written by Claude (Anthropic) in Claude Code". Never apologise for it, and never hide it.
4. **People decide.** When AI comes up, say who directed the work and who answers for it.
5. **What is not done is said plainly.** "This starter has not been flashed to a board yet." Never "coming soon", and never a date.
6. **Kind about other handhelds.** Name another console only to credit it or to say what it taught us. Never compare to run one down.
7. **Never the owner's employer.** Not by name, product, logo, place or voice, in words, pictures or sound.
8. **Show, then tell.** A post leads with the clip or the picture, made from the game's recording by `tools/clip.js`. The words say what you are looking at.
9. **No long dashes.** Use a full stop, a comma or a colon.
10. **"We" for the project.** Credit a person by their handle, as `CREDITS.md` does, and only for their part.

## Examples

Good:

> Scarf Trick. The rabbit runs, the scarf follows. Written by Claude (Anthropic) in Claude Code, directed by komsky. It plays in your browser and, compiled to C, on an ESP32-S3.

> Curtain Call was written by Claude Sonnet in one pass, from the Spellbook alone. That was the first test of the document that describes the console to an AI agent.

> The firmware builds for two boards. This starter has not been flashed to either of them yet.

Not like this, and why:

> ~~Introducing the revolutionary AI-powered handheld that changes everything!~~
> Sales language, and no fact in it.

> ~~Hocus Pocket — the open console — ships next month.~~
> Long dashes, and a date for something not done.

> ~~Better than the other handhelds out there.~~
> Runs others down, and says nothing about this one.

## Shapes

- **A short post** is one clip and one to three sentences: the game's name, its line from `cart.json`, what made it, and one link.
- **A release note** says what changed, in the order a player would notice it, then what is still not done.
- **A reply** answers the question asked, with a link to the file that proves it. If the answer is not in FACTS.md, say we will find out, and tell the owner.

Each channel's own length limit applies. A post that does not fit is cut to its first sentence and its link, not squeezed.
