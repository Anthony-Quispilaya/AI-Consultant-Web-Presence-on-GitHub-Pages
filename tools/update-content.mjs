import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

import Ajv from 'ajv'
import dotenv from 'dotenv'
import { parse as parseYaml, stringify as stringifyYaml } from 'yaml'

const repoRoot = path.resolve(process.cwd())
const contentPath = path.join(repoRoot, 'content', 'site.yaml')
const schemaPath = path.join(repoRoot, 'tools', 'schema.json')

// Allow project-local .env usage (gitignored) so users don't need to export
// in every terminal session.
dotenv.config({ path: path.join(repoRoot, '.env') })

function usage() {
  console.log('Usage: node tools/update-content.mjs "instruction..."')
}

function formatAjvErrors(errors = []) {
  return errors
    .map((e) => {
      const instance = e.instancePath || '(root)'
      const message = e.message || 'is invalid'
      return `- ${instance} ${message}`
    })
    .join('\n')
}

async function validateAgainstSchema(data) {
  const schemaText = await fs.readFile(schemaPath, 'utf8')
  const schema = JSON.parse(schemaText)
  const ajv = new Ajv({ allErrors: true, allowUnionTypes: true })
  const validate = ajv.compile(schema)
  const ok = validate(data)
  return { ok, errors: validate.errors ?? [] }
}

async function callOpenAI({ apiKey, model, instruction, currentYaml }) {
  const endpoint = 'https://api.openai.com/v1/chat/completions'

  const system = [
    'You update a single YAML file that drives a portfolio website.',
    'Return ONLY valid JSON (no markdown fences).',
    'The JSON must be the FULL updated document object (not a patch).',
    'Do not wrap it in any keys (return the object directly).',
    'Do NOT include secrets, API keys, tokens, or private data.',
    'Do NOT delete required top-level fields: name,title,tagline,about,services,projects,contact,branding.',
    'Preserve existing fields unless the instruction asks to change them.',
    'Keep email and links in plausible public format (no secrets).',
  ].join(' ')

  const user = [
    'INSTRUCTION:',
    instruction,
    '',
    'CURRENT YAML (for reference only):',
    currentYaml,
  ].join('\n')

  const body = {
    model,
    temperature: 0.2,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`OpenAI API error (${res.status}): ${text}`)
  }

  const json = await res.json()
  const content = json?.choices?.[0]?.message?.content
  if (!content || typeof content !== 'string') {
    throw new Error('OpenAI response did not include message content')
  }

  return content.trim()
}

async function main() {
  const instruction = process.argv.slice(2).join(' ').trim()
  if (!instruction) {
    usage()
    process.exit(1)
  }

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    if (process.env.OPEN_API_KEY) {
      console.log('It looks like you set OPEN_API_KEY, but this tool expects OPENAI_API_KEY.')
      console.log('Try: export OPENAI_API_KEY="$OPEN_API_KEY"')
      console.log('')
    }
    console.log('OPENAI_API_KEY is not set.')
    console.log('Manual mode: edit content/site.yaml directly, then run:')
    console.log('  npm run build')
    console.log('  (and push to main to deploy via GitHub Pages)')
    process.exit(0)
  }

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'

  const currentYaml = await fs.readFile(contentPath, 'utf8')
  let currentData
  try {
    currentData = parseYaml(currentYaml)
  } catch (err) {
    console.error('❌ Current content/site.yaml is not valid YAML; fix it first.')
    console.error(err?.message ?? String(err))
    process.exit(1)
  }

  const currentValidation = await validateAgainstSchema(currentData)
  if (!currentValidation.ok) {
    console.error('❌ Current content/site.yaml does not match schema; fix it first.')
    console.error(formatAjvErrors(currentValidation.errors))
    process.exit(1)
  }

  console.log(`🔧 Updating content/site.yaml using model: ${model}`)

  const updatedYaml = await callOpenAI({ apiKey, model, instruction, currentYaml })

  let updatedData
  // Prefer JSON output (more robust than YAML for LLMs), but keep YAML fallback.
  try {
    updatedData = JSON.parse(updatedYaml)
  } catch {
    try {
      updatedData = parseYaml(updatedYaml)
    } catch (err) {
      console.error('❌ Model output was not valid JSON or YAML. No changes written.')
      console.error(err?.message ?? String(err))
      process.exit(1)
    }
  }

  const updatedValidation = await validateAgainstSchema(updatedData)
  if (!updatedValidation.ok) {
    console.error('❌ Model output failed schema validation. No changes written.')
    console.error(formatAjvErrors(updatedValidation.errors))
    process.exit(1)
  }

  // Normalize formatting a bit to keep diffs clean.
  const normalizedYaml = stringifyYaml(updatedData).trimEnd() + '\n'

  await fs.writeFile(contentPath, normalizedYaml, 'utf8')
  console.log('✅ Updated content/site.yaml')
}

main().catch((err) => {
  console.error('❌ Update failed')
  console.error(err?.stack ?? err?.message ?? String(err))
  process.exit(1)
})
