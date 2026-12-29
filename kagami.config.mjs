/**
 * This repository, as kagami sees it.
 *
 * Most of kagami does not apply here and saying so is the point of this file.
 * There is no product to walk: no screens, no personas, no accounts, no API
 * whose data can confirm that a task actually happened. A brand repository has
 * one user and they are looking at pictures.
 *
 * What does apply is the half that grades a change and the half that judges
 * pixels. `surfaces` decides how much of a run a change owes, and the visual
 * layer's rules are the ones this repository was already following before it
 * had a name for them: a deviation is surfaced rather than silently accepted,
 * approving one means committing the new baseline in the same change, and a run
 * that never compared is a finding about the run rather than about the artwork.
 *
 * The last of those needed a change on kagami's side. Its "we compared"
 * signatures were Playwright's, hard-coded, and this repository's comparator is
 * not Playwright: it has no browser, renders through resvg and diffs the pixels
 * itself. `visual.comparedPatterns` exists because of that.
 */
export default {
  /** Whose review counts as the approval of a specification or a rule. */
  sponsors: ['SebiShepherd'],

  /** The commit these gates were adopted at; history before it is not judged. */
  adoptedAt: '3e86a73a8bc50971726a0d5a155308535202aa1e',

  /**
   * Where text a person reads is written: the guidelines page, the email
   * signature, the card, the letterhead and the words in the logos. Named here, because without screens
   * kagami reads these files as code and calls them clean. No dot between items
   * and no dash, on paper as on a screen: a screen reader passes over a middle
   * dot by default, so the items run together
   * (https://github.com/nvaccess/nvda/blob/master/source/locale/en/symbols.dic),
   * and the sponsor asked for the rule here on 2026-12-27.
   */
  language: { words: 'docs/words.txt', texts: [/^src\/(docs|build|print)\.mjs$/, /^brand\/(products|stationery)\/.+\.json$/] },

  /**
   * One screen: the guidelines, a public page strangers open. It is generated,
   * and that does not make it less of a screen. The files this repository ships
   * are judged by gates/check-baselines.mjs instead.
   */
  surfaces: [[/^(src\/docs\.mjs|docs\/index\.html)$/, 'guidelines']],

  /**
   * Code no single surface owns. The build reaches every asset, so a change to
   * it can move any of them, and a run is not narrowed by one.
   */
  shared: [
    /^brand\/tokens\/geometry\.json$/,
    /^src\/mark\.mjs$/,
    /^brand\/tokens\/(color|vocabulary)\.json$/,
    /^src\/(theme|emit)\.mjs$/,
    /^tools\/(tokens|theme)\.mjs$/,
    /^src\/(lockup|wordmark)\.mjs$/,
    /^brand\/(products|themes)\//,
    /^brand\/tokens\/typography\.json$/,
    /^src\/(print|pdf|path)\.mjs$/,
    /^brand\/(stationery|tokens\/print\.json)/,
    /^src\/(build|svg|tokens|baseline)\.mjs$/,
    /^brand\/fonts\//,
    // The lockfile belongs here rather than in `ignored`, and the reason is
    // specific: the renderer is a dependency. A resvg patch bump moves the
    // antialiasing on every asset in the repository, and a change that can do
    // that is not a change to nothing.
    /^package(-lock)?\.json$/,
  ],

  /**
   * Appearance without structure: a colour that moved cannot change what a
   * lockup *is*, only what it looks like, and the visual layer runs on every
   * change anyway.
   */
  tokensOnly: [/^brand\/tokens\/color\.json$/],

  /**
   * Files that cannot change what anybody sees. `baselines/` is here for a
   * reason worth stating: it is the record of what changed, not a thing that
   * changes, and grading a run by the size of its own evidence would make every
   * approval look like a rewrite.
   */
  ignored: [
    /^docs\/(?!index\.html$)/,
    /^dist\//,
    /^prototypes\//,
    /^\.github\//,
    /\.md$/,
    /\.test\.mjs$/,
    /^baselines\//,
    /^init\//,
    // The verification layer itself. kagami's own defaults make this argument
    // and it holds here: a change to what checks the artwork is not a change to
    // the artwork. These files are still `normative`, so they still owe their
    // research; they just do not owe a run of themselves.
    /^gates\//,
    /^src\/validate\.mjs$/,
    /^tools\/(validate|baselines)\.mjs$/,
    /^brand\/consumers\//,
    /^kagami\.config\.mjs$/,
  ],

  /**
   * The rules, as opposed to the things that carry them out. A change here owes
   * its research: a gate whose threshold moved without a reason is a gate that
   * will move again.
   */
  normative: [/^gates\//, /^brand\/tokens\//, /^src\/(?!.*\.test\.mjs$).+\.mjs$/, /^kagami\.config\.mjs$/],

  visual: {
    command: ['npm', 'run', 'page'],
    baselinesDir: 'baselines/page',
    resultsDir: 'test-results',
    updateHint: 'npm run page:approve in the container of the CI job, and commit the result in the same change',
    /** What Playwright prints when it compared, or found no picture to compare with. */
    comparedPatterns: [/of all image pixels\) are different/, /Expected an image \d+px by/, /snapshot doesn't exist/i],
    frames: [
      [390, 844],
      [1280, 720],
    ],
    /** The page has two states, light and dark. The shipped files are compared by gates/check-baselines.mjs. */
    pairs: [
      { surface: 'guidelines', state: 'light', narrow: 'guidelines-light-narrow.png', wide: 'guidelines-light-wide.png' },
      { surface: 'guidelines', state: 'dark', narrow: 'guidelines-dark-narrow.png', wide: 'guidelines-dark-wide.png' },
    ],
  },

  /** How packages are updated: how often, after what wait, and by whom (packet 0007). */
  dependencies: { policy: 'docs/dependency-policy.md' },

  /**
   * No personas, no tasks, no seed, no API. There is nobody to walk and nothing
   * to sign into. `gates/` is this repository's own verification layer and it
   * runs on every push; kagami grades what those gates owe rather than
   * replacing them.
   */
  catalogueRoots: [],
};
