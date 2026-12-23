import { STACK_CAPACITY } from '../engine/stackSteps.js'

export function parseBoundedIntList(
  rawText,
  { capacity = 5, entityName = 'Stack' } = {},
) {
  const trimmed = rawText.trim()
  if (!trimmed) {
    return { values: [], error: '' }
  }

  const parts = trimmed.split(',')
  const values = []

  for (const part of parts) {
    const piece = part.trim()
    if (!piece) {
      return {
        values: null,
        error: 'Remove blank entries or extra commas.',
      }
    }
    if (/^-?\d+\.\d+$/.test(piece)) {
      return {
        values: null,
        error: 'Decimals are not allowed; use whole integers only.',
      }
    }
    if (!/^-?\d+$/.test(piece)) {
      return {
        values: null,
        error: 'Use comma-separated integers only (no text or symbols).',
      }
    }
    const num = Number(piece)
    if (num < -999 || num > 999) {
      return {
        values: null,
        error: 'Each integer must be between -999 and 999.',
      }
    }
    values.push(num)
  }

  if (values.length > capacity) {
    return {
      values: null,
      error: `${entityName} capacity is ${capacity}; enter at most ${capacity} integers.`,
    }
  }

  return { values, error: '' }
}

export function parseStackInput(rawText, capacity = STACK_CAPACITY) {
  return parseBoundedIntList(rawText, { capacity, entityName: 'Stack' })
}
