import { describe, test } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const repoRoot = '/Users/syum/dev/npm-pixell-agent-ui'
const checklistPath = path.join(repoRoot, 'checklist.md')

const markdown = fs.readFileSync(checklistPath, 'utf8')

const lines = markdown.split(/\r?\n/)
const sectionRegex = /^##\s+(.*)$/
const checkboxRegex = /^\s*-\s\[( |x|X)\]\s+(.*)$/

/** @typedef {{ section: string, text: string, checked: boolean }} ChecklistItem */
/** @type {ChecklistItem[]} */
const items = []

let currentSection = 'General'
for (const line of lines) {
	const sectionMatch = line.match(sectionRegex)
	if (sectionMatch) {
		currentSection = sectionMatch[1].trim()
		continue
	}
	const checkboxMatch = line.match(checkboxRegex)
	if (checkboxMatch) {
		const checked = /x/i.test(checkboxMatch[1])
		const text = checkboxMatch[2].trim()
		items.push({ section: currentSection, text, checked })
	}
}

// Group by section
/** @type {Record<string, ChecklistItem[]>} */
const bySection = {}
for (const item of items) {
	if (!bySection[item.section]) bySection[item.section] = []
	bySection[item.section].push(item)
}

for (const [section, sectionItems] of Object.entries(bySection)) {
	describe(section, () => {
		for (const item of sectionItems) {
			// Create a todo for every checklist item. As items are completed in the codebase,
			// these can be converted into real tests and/or marked as done in checklist.md
			test.todo(item.text)
		}
	})
} 