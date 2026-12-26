# Spec 0002: how this repository is built, checked and changed

Status: **proposed.** It holds once the sponsor approves the pull request that
carries it (#19). Nothing below is built before that.

Input: [`../research/repository-architecture.md`](../research/repository-architecture.md).

## The rule behind every other rule

The sponsor, 2026-12-26: research comes first; where it finds a standard or
established practice, that is used; where it finds none, we design our own from
what is known. That is also kagami's rule: every capability traces to a
reference or to a **declared invention**, and an undeclared one is a defect.

So every row below carries its basis:

- **standard**: a specification or a platform's own requirement
- **practice**: at least one named repository or project does it
- **own**: nobody was found to settle it; the reason is written down

## Structure

| # | Rule | Basis |
| - | ---- | ----- |
| S1 | Every asset is generated from parameters, tokens and one font. Nothing in `dist/` is drawn or edited | practice: NixOS, Extension-Mesh, Primer |
| S2 | Tokens use the DTCG 2025.10 format | standard: DTCG, a stable community specification, not a W3C standard |
| S3 | `dist/` is committed | own: consumers fetch files from a CDN by tag, and a change to an asset shows in the pull request |
| S4 | CI rebuilds and compares; a tag publishes the release | practice: Extension-Mesh |
| S5 | Code is Apache-2.0, the marks are reserved | practice for the split (NixOS, Extension-Mesh); own for reserving the marks, reasons in `NOTICE` |

## How a change is made

| # | Kind of change | Who decides | Basis |
| - | -------------- | ----------- | ----- |
| C1 | **Core of the brand**: the mark, the brand colours, the typeface, the standard lockup | the sponsor, on before and after pictures, before the merge | practice: NixOS names a steward for exactly these |
| C2 | **A rule**: a check, a threshold, this document | the sponsor, on the written basis | own, taken from kagami |
| C3 | **Extension**: a new product, form or format that follows the rules | the sponsor, once, on the pictures | practice: Octicons wants the requestor and a designer |
| C4 | **Repair**: the output did not do what a decision already says | merged on green, reported afterwards with pictures | own, taken from kagami |

C5. C1 and C2 leave a numbered entry in `docs/decisions.md` with context,
decision and cost. A replaced entry stays and is marked superseded.
Basis: practice (Nygard).

## Checks

K1. A check names its basis in its own file: a standard, a platform rule, a
maintained tool, or a numbered decision. A check that can name none is not
added. Basis: practice for choosing checks with a reason (Font Bakery), own for
refusing the rest.

K2. A maintained tool is preferred over a check written here. Basis: own.

K3. Everything somebody looks at is compared with an approved picture,
print files included: each PDF page is rendered and compared like the SVGs.
Basis: practice (pdf-visual-diff, Playwright). A picture proves that nothing
moved, not that it was right the first time, so the first picture of a file is
approved by the sponsor under C3.

K4. What changes for the existing fifteen:

| Check | Change |
| ----- | ------ |
| `check-contrast` | keeps 3:1 for the mark, named as our own choice. WCAG exempts logos |
| `check-safe-zones` | measured against Android's 66 dp instead of 72. The logo is also asked to be at least 48 dp and is 47.5, so size and margin are settled together, on pictures |
| `check-workflows` | replaced by actionlint, if it catches the case the check was written for |
| `check-baselines` | also covers the print files (K3) |
| the six with no outside source | each names the decision it enforces, or gets one, or goes |
| the others | unchanged |

## Versions

| # | Rule | Basis |
| - | ---- | ----- |
| V1 | SemVer. The public interface is the file names in `dist/`, the token names and how a mark looks. A released version is never changed | standard: SemVer; own for naming the interface |
| V2 | **Major**: a file or token is removed or renamed, or a mark, a brand colour or a standard lockup visibly changes | practice for removal (Simple Icons, Porsche). **Own for looks**, because the sources disagree: a consumer shows the logo to their customers, so they should decide when it changes |
| V3 | **Minor**: something is added. **Patch**: a repair under C4 | standard: SemVer |
| V4 | Before 1.0.0 a minor version does what a major one does later. 1.0.0 follows once this specification is built | standard: SemVer lets anything change below 1.0.0 and says software in production "should probably already be 1.0.0"; own for the exact moment |
| V5 | `CHANGELOG.md` has an entry for every version, with pictures linked where looks changed | practice: Keep a Changelog |

## Print

P1. The target is PDF/X. Which version, and which printing condition, comes
from the printer. Basis: standard. **Deferred** until a printer is chosen; the
CMYK values are unproofed until then as well, and nothing here is print-ready.

P2. Until then K3 guards how the files look.

## kagami

G1. The change process (C1 to C5, sources, approvals) is enforced by kagami's
gates at a pinned version, not by a copy or a reduced edition of them. Basis:
own; kagami is the only model here that already does it.

G2. A gate that does not fit is left out through kagami's own states, never by
editing it. Today kagami would count this repository as one with screens,
because it holds generated CSS and a guidelines page. That is repaired in
kagami, for every repository of this kind.

G3. CI fetches kagami with a read-only deploy key and runs on GitHub's runners,
never on ours. Basis: practice for the runners, GitHub's own guidance for public
repositories; own for the key.
Accepted cost: what the gates print is readable by anybody with a GitHub
account.

## Order of work

1. kagami: a repository of generated assets is not a repository with screens
   (G2). Tried on this repository and on wavingui, which is also public and
   not wired.
2. Here: wire kagami (G1, G3).
3. Here: K1 to K4, the changelog, and D1, which still says the repository is
   private.
4. Release 1.0.0.

Each step is one packet and one pull request. Step 1 changes a kagami rule, so
it needs the sponsor's approval there; steps 2 to 4 are covered by this
specification, except the Android icon, which is a visible change (C1).
