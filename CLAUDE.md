# CLAUDE.md

This repository works under kagami, a framework whose rules are gates in CI and
not good intentions. If a gate refuses, its message says how to settle it.

- **What holds here:** `docs/specs/0002-how-this-repository-works.md`: who
  decides what, what a check must rest on, how a version is counted. Read it
  before changing anything.
- **Work happens in packets:** one file under `docs/packets/`, one branch, one
  pull request, merged with a merge commit. The shape is
  `docs/templates/packet.md`. Every commit names its packet: `Packet: 0001`.
- **Research before design.** A standard or an established practice is used
  where one exists; where none is found, our own design is declared as such.
- **The sponsor decides** the core of the brand, every new rule and every new
  product or form, on pictures. A repair of what is already decided is merged
  on green and shown afterwards.
- **Nothing in `dist/` is edited by hand.** Change the source and run
  `npm run check`.
- This repository is public, and so are its CI logs. No private data, and no
  text out of kagami, in commits, pull requests or gate output.
