# Packet 0005: the kagami version is a stable one, and a tool raises it

- Status: **done**
- Started: 2026-12-29T12:00:00+01:00
- Issue: none; what packets 0001 and 0003 left open, with the contents sent by
  the session that maintains kagami
- Appetite: **hour**

## Brief

- Objective: this repository is held to a stable kagami version, and a newer
  one reaches it as a pull request without anybody noticing first
- Output: `.github/kagami-version` with a stable version; `renovate.json`
- Tools: kagami's update preset; actionlint and the gates
- Boundaries: no asset changes and no package is raised here. No written policy
  for dependencies yet, which kagami keeps naming as open
- Sources: <https://docs.renovatebot.com/modules/manager/regex/>

## Reference

- Renovate: "With customManagers using regex you can configure Renovate so it
  finds dependencies that are not detected by its other built-in package
  managers" (<https://docs.renovatebot.com/modules/manager/regex/>, read
  2026-12-27). Taken: `custom.regex` is named among the managers, or the version
  file is not read.

## Decisions

None. Spec 0002, G1, holds this repository to a pinned version of kagami.

## Measured

By the session that maintains kagami, as a dry run against this repository with
this configuration: the preset loads, and the version file is offered an update.
The form with a version name was not tried there yet, because the file still
named a commit. It is tried once this is merged, before the nightly job takes
this repository in.

## Done when

- [x] test: npm run gates
- [x] gate: check-framework-pin
- [x] gate: check-packet-done
