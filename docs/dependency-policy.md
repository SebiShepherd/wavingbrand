# How packages are updated here

- Tool configuration: `renovate.json`
- Frequency: weekly; minor and patch in one group per ecosystem, each major on its own
- Cooldown: 7 days; 14 days for updates merged without a person; none for the kagami version, which comes from this owner's own repository
- Merged without a person: patch and minor of npm packages outside 0.x, their security fixes among them, and the kagami version in `.github/kagami-version`; never a major
- Condition for that: only behind required status checks on the default branch
- CI dependencies: GitHub Actions pinned by commit hash and updated by the tool
- Security updates: on, no cooldown, none of medium or higher open past 60 days
- Update pull requests: author `app/kagami-renovate`
- Updated by hand: none
- Install scripts: none
- Delivered without a person: nothing; a product takes a version when it raises its tag

## Why

- A wait of seven days answers a release somebody broke into. Renovate:
  `minimumReleaseAge` makes it "wait for a specified amount of time before
  suggesting a dependency update"
  (<https://docs.renovatebot.com/configuration-options/>, read 2026-12-29).
- Small updates merge without a person because that is the sponsor's decision for
  all projects, and because CI looks more closely than a person would. `build ·
  gates` builds `dist/` anew and refuses a single changed byte, and compares every
  logo and print page with its approved picture. `guidelines page` does so for the
  page. Both are required on `main`. If something moved, the pull request stays
  red, the old version stays in use, and an agent looks for the cause.
- `@playwright/test` has a pull request of its own, because a new browser may draw
  the page differently and would hold up the others. CI reads the version of its
  container from `package.json`, so the two cannot drift apart.
- What a product installs is `dist/` and the tokens. None of the packages here
  reaches it.
