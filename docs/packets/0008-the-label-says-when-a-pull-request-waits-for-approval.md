# Packet 0008: the label says when a pull request waits for approval

- Status: **done**
- Started: 2026-12-30T09:00:00+01:00
- Issue: none; asked for by the session that maintains kagami, whose next version
  refuses a project without the two label jobs
- Appetite: **sitting**

## Brief

- Objective: a pull request carries `ready for approval` when it waits for the
  sponsor's approval alone, and loses the label with the next push
- Output: the jobs `unready` and `ready` in `.github/workflows/ci.yml`; the job
  `ready` in `.github/workflows/pr-description.yml`; the job `framework gates`
  moved into `.github/workflows/ci.yml`, and its own workflow file removed
- Tools: actionlint
- Boundaries: what each check judges does not change, and neither do the names
  of the required ones. A pull request from a fork still gets no key and is
  still blocked with a notice
- Sources: <https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs>,
  <https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions>

## Reference

- GitHub: jobs left out of a re-run "keep their outputs from the previous
  attempt"
  (<https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs>,
  read 2026-12-30). Taken: an edited description makes the last job alone judge
  again.
- GitHub: a skipped job "will report its status as "Success". It will not
  prevent a pull request from merging, even if it is a required check"
  (<https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions>,
  read 2026-12-26). Kept from packet 0004: no pull request starts a job under a
  required name.

## Decisions

None. The label is the framework's, and its two jobs come from the framework's
template. One thing had to change around them: the last job judges once, so every
required check has to be a job it can wait for. They stood in two workflows, and
one of these ran a second time for the pull request. Now all of them are in one
workflow that runs once per push.

A fork therefore gets no build run any more. It was blocked before as well, and
a maintainer still brings the change onto a branch here, where everything runs.

## Measured

On SebiShepherd/wavingbrand#31, 2026-12-29: `framework gates` ended at 12:37:47,
the build of the push at 12:37:51 and the build of the pull request at 12:37:54.
A label judged at the end of the first would have found the others running, and
nothing would have judged again.

## Done when

- [x] test: actionlint
- [x] test: npm run gates
- [x] gate: check-packet-done
