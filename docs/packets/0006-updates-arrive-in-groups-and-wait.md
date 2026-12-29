# Packet 0006: updates arrive in groups and wait

- Status: **done**
- Started: 2026-12-29T13:00:00+01:00
- Issue: none; the update rules shared by the sponsor's projects, sent by the
  session that maintains kagami
- Appetite: **hour**

## Brief

- Objective: updates of other packages come once a week, in groups and after a
  wait, and only the kagami version is merged without a person
- Output: `renovate.json`
- Tools: Renovate's own configuration check, in strict mode
- Boundaries: no package is raised here. The written policy and workflow
  actions held to a commit are a packet of their own, because kagami refuses
  from the day the policy is named
- Sources: <https://docs.renovatebot.com/configuration-options/>

## Reference

- Renovate: `minimumReleaseAge` makes it "wait for a specified amount of time
  before suggesting a dependency update"; `prConcurrentLimit` "limits Renovate
  to a maximum of x concurrent PRs open at any time" and leaves security ones
  out; with `dependencyDashboardApproval` it waits "for your approval from the
  Dependency Dashboard before creating a branch/PR"
  (<https://docs.renovatebot.com/configuration-options/>, read 2026-12-29).
  Taken: all three, with the values of the sponsor's other projects.

## Decisions

None. The rules are the shared ones. A raised renderer or font reader can move
the approved pictures, and none of them is merged without a person.

## Measured

- Before, in a dry run by the session that maintains kagami: seven separate
  pull requests with new major versions.
- `renovate-config-validator --strict` accepts the file, 2026-12-29.

## Done when

- [x] test: renovate-config-validator --strict renovate.json
- [x] test: npm run gates
- [x] gate: check-packet-done
