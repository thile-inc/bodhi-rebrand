// Rebuilds styles.css from src/input.css. Only needed after changing classes in the HTML or app.js.
import postcss from 'postcss'
import tailwind from '@tailwindcss/postcss'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const input = fileURLToPath(new URL('./src/input.css', import.meta.url))
const output = fileURLToPath(new URL('./styles.css', import.meta.url))

const result = await postcss([tailwind({ optimize: { minify: true } })]).process(readFileSync(input, 'utf8'), {
  from: input,
  to: output,
})
writeFileSync(output, result.css)
console.log(`styles.css written (${result.css.length} bytes)`)
