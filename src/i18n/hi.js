import common from './hi/common'
import home from './hi/home'
import pages from './hi/pages'
import content from './hi/content'
import staticPages from './hi/static'

/**
 * Hindi lookup keyed by the English source string.
 * A missing key falls back to the English text, so the interface never
 * renders an empty label.
 */
const hi = {
  ...common,
  ...home,
  ...pages,
  ...content,
  ...staticPages,
}

export default hi
