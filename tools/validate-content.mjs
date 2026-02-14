import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

import Ajv from 'ajv'
import { parse as parseYaml } from 'yaml'

const repoRoot = path.resolve(process.cwd())
const contentPath = path.join(repoRoot, 'content', 'site.yaml')
const schemaPath = path.join(repoRoot, 'tools', 'schema.json')

function formatAjvErrors(errors = []) {
  return errors
    .map((e) => {
      const instance = e.instancePath || '(root)'
      const message = e.message || 'is invalid'
      return `- ${instance} ${message}`
    })
    .join('\n')
}

async function main() {
  const [yamlText, schemaText] = await Promise.all([
    fs.readFile(contentPath, 'utf8'),
    fs.readFile(schemaPath, 'utf8'),
  ])

  let data
  try {
    data = parseYaml(yamlText)
  } catch (err) {
    console.error(`❌ Failed to parse YAML at ${path.relative(repoRoot, contentPath)}`)
    console.error(err?.message ?? String(err))
    process.exit(1)
  }

  let schema
  try {
    schema = JSON.parse(schemaText)
  } catch (err) {
    console.error(`❌ Failed to parse JSON schema at ${path.relative(repoRoot, schemaPath)}`)
    console.error(err?.message ?? String(err))
    process.exit(1)
  }

  const ajv = new Ajv({ allErrors: true, allowUnionTypes: true })
  const validate = ajv.compile(schema)

  const ok = validate(data)
  if (!ok) {
    console.error(`❌ Content validation failed for ${path.relative(repoRoot, contentPath)}`)
    console.error(formatAjvErrors(validate.errors))
    process.exit(1)
  }

  console.log(`✅ Content valid: ${path.relative(repoRoot, contentPath)}`)
}

main().catch((err) => {
  console.error('❌ Unexpected error during validation')
  console.error(err?.stack ?? err?.message ?? String(err))
  process.exit(1)
})
