# Packet 0004: a pull request nobody judged cannot pass

- Status: **done**
- Started: 2026-12-28T12:00:00+01:00
- Issue: SebiShepherd/wavingbrand#26
- Appetite: **sitting**

## Brief

- Objective: `framework gates` is green only where kagami judged the change. A
  pull request from a fork, which kagami cannot judge, is blocked and says why
- Output: `.github/workflows/framework-gates.yml`, on push alone; a job of its
  own for forks in `.github/workflows/pr-description.yml`;
  `.github/actions/kagami/action.yml`, which fails without the key everywhere
- Tools: the form wavingui proved in SebiShepherd/wavingui#62
- Boundaries: no asset changes. `visual.pairs` stays unset
- Sources: <https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions>

## Reference

- GitHub: a skipped job "will report its status as "Success". It will not
  prevent a pull request from merging, even if it is a required check"
  (<https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions>,
  read 2026-12-26). Taken: no pull request starts a job under the required name.

## Decisions

None. It repairs packet 0001, whose objective is that a change is refused when
the process was not followed: with the notice for forks the required check ended
green without a judgement.

## Measured

By the session that changed wavingui, there, on 2026-12-28: with this form a
planted fault is blocked, a clean change merges, and a branch played as a fork
is blocked with every other check green. No real fork was tried, there or here.

## Done when

- [x] test: actionlint
- [x] test: npm run gates
- [x] gate: check-packet-done
