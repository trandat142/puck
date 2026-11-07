/**
 * The app config is the studio landing-page config.
 *
 * The original Puck demo blocks (`config/blocks`) are kept in the tree as
 * reference examples but are no longer registered here. Note that
 * `scripts/e2e/smoke.mjs` still drags `Heading`/`Grid` drawer items, so that
 * script needs retargeting (or a nested block) before it can run against this
 * config.
 */
export { default, conf, componentKey } from "./studio";
