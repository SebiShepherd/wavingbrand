# Changelog

Every release, newest first, in the form of
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with a comma before
the date. Versions follow
[Semantic Versioning](https://semver.org/) as spec 0002 counts them: a visible
change of a mark, a brand colour or a standard lockup is a breaking one, and
before 1.0.0 a breaking change raises the minor version.

## [Unreleased]

### Added

- Every page of a print PDF is compared with an approved picture.
- Every check names what it rests on.
- The guidelines page is compared with approved pictures, light and dark, narrow
  and wide.

### Changed

- actionlint reads the workflow files instead of a check of our own.
- The checks run once per push, in one workflow, and a pull request that waits
  for approval alone carries the label `ready for approval`.
- The guidelines page brings its own fonts and loads nothing from another server.

## [0.5.0], 2026-12-26

### Changed

- The mark stands between WAVING and EYE on the card, the letterhead, the print
  files, the email signature and the Open Graph card
  ([pictures](https://github.com/SebiShepherd/wavingbrand/pull/18)).

### Removed

- `dist/wavingeye/lockup-horizontal-*`. Use `lockup-split-*`.

### Fixed

- The Open Graph cards of WavingEye and Hikaru were black on navy.
- Type stood too high beside the mark in every print file.
- `dist/manifest.json` named version 0.1.0 in every release.

## [0.4.0], 2026-12-16

### Added

- The kagami product.

## [0.3.0], 2026-12-05

### Changed

- WavingPanel's wordmark is OPS.

## [0.2.0], 2026-12-05

### Added

- The WavingPanel product, the split intro and its audio signature.

## [0.1.0], 2026-09-06

First release.

[Unreleased]: https://github.com/SebiShepherd/wavingbrand/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/SebiShepherd/wavingbrand/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/SebiShepherd/wavingbrand/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/SebiShepherd/wavingbrand/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/SebiShepherd/wavingbrand/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/SebiShepherd/wavingbrand/releases/tag/v0.1.0
