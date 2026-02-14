import { parse as parseYaml } from 'yaml'

// Vite will inline this file content at build time.
// Updating content/site.yaml + rebuilding republish updates the site.
import siteYaml from '../../content/site.yaml?raw'

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

export function loadContent() {
  const data = parseYaml(siteYaml)

  assert(data && typeof data === 'object', 'Content is not an object')
  assert(typeof data.name === 'string' && data.name.length > 0, 'Missing: name')
  assert(typeof data.title === 'string' && data.title.length > 0, 'Missing: title')
  assert(typeof data.tagline === 'string' && data.tagline.length > 0, 'Missing: tagline')
  assert(typeof data.about === 'string' && data.about.length > 0, 'Missing: about')
  assert(Array.isArray(data.services) && data.services.length > 0, 'Missing: services')
  assert(Array.isArray(data.projects) && data.projects.length > 0, 'Missing: projects')
  assert(data.contact && typeof data.contact.email === 'string', 'Missing: contact.email')
  assert(data.branding && typeof data.branding.accentColor === 'string', 'Missing: branding.accentColor')

  return data
}
