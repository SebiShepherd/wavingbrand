# How packages are updated here

- Tool configuration: `renovate.json`
- Frequency: weekly; minor and patch in one group per ecosystem, each major on its own
- Cooldown: 7 days; none for the kagami version, which comes from this owner's own repository
- Merged without a person: the kagami version in `.github/kagami-version`, nothing else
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
- Nothing but the kagami version merges without a person, because a renderer or
  a font reader can move every logo by a pixel. The approved pictures show it,
  and somebody has to look.
- `@playwright/test` and the container of the job `guidelines page` in
  `.github/workflows/ci.yml` are one version. Raised apart, the job finds no
  browser and turns red, so an update of one is completed with the other in the
  same pull request.
- What a product installs is `dist/` and the tokens. None of the packages here
  reaches it.
