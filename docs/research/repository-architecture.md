# How a brand repository is built and changed

Status: **research, nothing decided.** Read 2026-12-26. The sponsor decides the
open questions at the end; until then no check and no rule is added.

Question: how do others structure, check, change and release a repository whose
product is generated brand assets, and which of that rests on a standard?

Limits: six repositories, one reading each. "Not stated" means the pages read
did not say it. Quotes were taken by a reading agent and not all checked
a second time. Rows marked *summary* were not read word for word.

## Is there a standard for the whole?

None was found. ISO 20671 and ISO 10668 cover brand evaluation and valuation,
not logos or repositories (search result, texts not read). There are standards
for the parts, and practice for the rest.

## What others do

| Topic | Evidence | Strength |
| ----- | -------- | -------- |
| Assets are generated from a source | [NixOS](https://github.com/NixOS/branding): logos "are generated using Python". [Extension-Mesh](https://github.com/Extension-Mesh/brand): sources, tokens and a build that writes `dist/`. [Primer primitives](https://github.com/primer/primitives): tokens compiled to `dist/` | practice, 3 of 6 |
| CI runs the same build, a tag publishes it | Extension-Mesh: "GitHub Actions runs the same build for every change"; "Tagged versions also receive release assets" | practice |
| Generated files are committed | not stated by any of the six | none |
| A change starts with a proposal | NixOS: "Open a GitHub issue or discussion thread first". Primer: "Please ask first before embarking on any significant pull request" | practice, 2 of 6 |
| A named person approves the core of the brand | NixOS: changes to "logo geometry, primary palette, typeface" go to the "Brand and Design Steward". [Octicons](https://raw.githubusercontent.com/primer/octicons/main/CONTRIBUTING.md): the requestor "and at least one designer" | practice, 2 of 6 |
| Decisions are recorded and replaced, not edited | [Nygard](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions): context, decision, status, consequences; a reversed one is kept "but mark it as superseded" | practice |
| Tokens have a format | [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/): "considered stable", and "not a W3C Standard" | specification |
| Versions | [SemVer](https://semver.org/): a released version "MUST NOT be modified"; below 1.0.0 "Anything MAY change at any time" | specification |
| Removing an asset is a major change | [Simple Icons](https://raw.githubusercontent.com/simple-icons/simple-icons/develop/VERSIONING.md): "Removed icons" are major. [Porsche](https://designsystem.porsche.com/v4/must-know/versioning/): "removal or renaming" | practice, agrees |
| Changing how an asset looks | Simple Icons: "Updated SVGs" are a patch. [Volvo](https://designsystem.volvocars.com/web/developing/releases/): a patch, unless it "can affect layout". Porsche: breaking changes "in code or design" are major | practice, **disagrees** |
| Changelog | [Keep a Changelog](https://keepachangelog.com/en/1.1.0/): "an entry for every single version" | practice |
| Code and marks under different terms | NixOS and Extension-Mesh: MIT for code, CC BY 4.0 for the marks | practice; ours reserves the marks, which is stricter |

## How others choose their checks

[Font Bakery](https://fontbakery.readthedocs.io/en/latest/developer/writing-profiles.html)
checks font repositories and is the closest model found. A *profile* is "a
container for a set of checks". A project includes one and may exclude checks
it has "decided that you don't need to run", or change a check's status
with a written reason. So checks are chosen from a known set with a reason, not
invented one by one. Google Fonts adds `make proof`, which renders
[proofs](https://github.com/googlefonts/googlefonts-project-template) for a
person to look at.

For PDFs the known method is to render the page and compare it with an approved
picture ([pdf-visual-diff](https://github.com/moshensky/pdf-visual-diff)). That
is what `check-baselines` already does for SVG.

## The fifteen checks here, by what they rest on

| Check | Rests on | Finding |
| ----- | -------- | ------- |
| `check-theme-roles`, `check-vocabulary` | WCAG 2.2 contrast | sound for text |
| `check-contrast` | names WCAG | **wrong basis.** WCAG [exempts logos](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html): "Logos are exempted from contrast requirements". 3:1 for the mark is our own choice and should say so |
| `check-safe-zones` | platform rules | **out of step.** It uses 72 dp. [Android](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive) says a logo "must not exceed 66x66 dp" and is "at least 48x48 dp"; ours is 0.44 of 108, so 47.5 dp. The 80 % circle for maskable icons matches the W3C manifest (*summary*) |
| `check-print` | nothing named | **incomplete.** [PDF/X](https://en.wikipedia.org/wiki/PDF/X) asks for an output intent and a TrimBox or ArtBox. No file here has an output intent, and the lockup files have no TrimBox. ISO 15930-7 itself could not be read |
| `check-workflows` | own code | a maintained tool does more: [actionlint](https://github.com/rhysd/actionlint) |
| `check-baselines` | picture comparison, common practice | sound, but blind to PDF; type stood one cap height too high in every print file from 2026-09-05 and nothing saw it |
| `check-dist-clean`, `check-manifest` | rebuild and compare, common practice | sound as long as `dist/` is committed |
| `check-geometry`, `check-cuts`, `check-legibility`, `check-tight-bounds`, `check-consumers`, `check-provenance` | this repository's own decisions and measurements | no outside source; legitimate only as recorded own decisions |

Missing against the practice above: a changelog, a written change process, a
named approver, a versioning rule. D1 is also out of date: it says the
repository is private, and it is public.

## Does it need kagami?

Two different things are asked for. **How work is proposed, sourced, approved
and recorded** is general, and kagami holds it. **What a logo file must
satisfy** is specific to brands, and kagami has nothing on it.

- **Leaving rules out is built in.** Since packet 0079 each gate says that it
  applies, does not apply (from a fact in the repository), or is not adopted.
  Asked about this repository, its list gives 19 applying, 6 not adopted, 3 not
  applying. Some of the 19 are about screens and need a look, because this
  repository draws one page and no product. A second, reduced edition would
  have to be kept in step by hand.
- **Private kagami, public repository.** A public repository
  [cannot call](https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations)
  a private repository's reusable workflow. A
  [deploy key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys)
  works: it opens "a single repository", "read-only by default", and secrets
  "are not passed to the runner when a workflow is triggered from a forked
  repository"
  ([GitHub](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions)).
  Two costs: anybody with a GitHub account can read the run logs of a public
  repository, so what the gates print is public, and self-hosted runners
  "should almost never be used for public repositories"
  ([GitHub](https://docs.github.com/en/actions/reference/security/secure-use)),
  so this one stays on GitHub's runners.
- **Forgejo does not answer this.** A public repository using private tooling
  needs a credential there too, and secrets are withheld from forks
  [in the same way](https://forgejo.org/docs/latest/user/actions/reference/).
  It may be worth having for other reasons.

## Open questions for the sponsor

1. Where does the change process come from: kagami with the gates that do not
   fit left out, or a short written process in this repository alone?
2. May a check exist only if it names its basis: a standard, a platform rule, a
   maintained tool, or a recorded decision of the sponsor?
3. Is a visible change to a mark a major version? The sources disagree.
4. Should print files meet PDF/X? This needs the printer's requirements.
