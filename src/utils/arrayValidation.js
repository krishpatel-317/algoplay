import { ARRAY_CAPACITY } from '../engine/arraySteps.js'

export function parseArrayInput(rawText, { isSystemGrown = false, operation }) {
  const trimmed = rawText.trim()
  if (!trimmed) {
    if (isSystemGrown) {
      if (operation === 'insert') {
        return { values: [], error: '' }
      }
      return {
        values: [],
        error: 'Array is empty. Click Reset array or switch to Insert.',
      }
    }
    return { values: null, error: 'Enter 1 to 8 comma-separated integers.' }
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

  const maxTyped = isSystemGrown ? ARRAY_CAPACITY : 8
  if (values.length > maxTyped) {
    return {
      values: null,
      error: isSystemGrown
        ? `Array cannot exceed capacity of ${ARRAY_CAPACITY}.`
        : `Enter at most 8 integers when typing an array (capacity is ${ARRAY_CAPACITY}).`,
    }
  }

  if (operation === 'insert' && values.length >= ARRAY_CAPACITY) {
    return {
      values,
      error: `Array is at full capacity (${ARRAY_CAPACITY}/${ARRAY_CAPACITY}). Delete an element or reset the array to insert.`,
    }
  }

  return { values, error: '' }
}

export function parseIndexInput(rawText, { operation, arrayLength }) {
  if (operation === 'traverse') {
    return { value: null, error: '' }
  }
  const trimmed = rawText.trim()
  if (!trimmed) {
    return { value: null, error: 'Enter an index integer.' }
  }
  if (/^-?\d+\.\d+$/.test(trimmed)) {
    return {
      value: null,
      error: 'Index must be a whole integer, not a decimal.',
    }
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { value: null, error: 'Index must be a valid integer.' }
  }
  const index = Number(trimmed)
  if (arrayLength === 0) {
    if (operation === 'insert') {
      if (index !== 0) {
        return {
          value: null,
          error: 'When the array is empty, insert index must be 0.',
        }
      }
      return { value: 0, error: '' }
    }
    return {
      value: null,
      error: 'Array is empty; no valid index exists.',
    }
  }

  const maxIndex = operation === 'insert' ? arrayLength : arrayLength - 1
  if (index < 0 || index > maxIndex) {
    return {
      value: null,
      error: `Index must be between 0 and ${maxIndex}.`,
    }
  }

  return { value: index, error: '' }
}

export function parseValueInput(rawText, { operation }) {
  if (operation !== 'insert') {
    return { value: null, error: '' }
  }
  const trimmed = rawText.trim()
  if (!trimmed) {
    return { value: null, error: 'Enter a value between -999 and 999.' }
  }
  if (/^-?\d+\.\d+$/.test(trimmed)) {
    return {
      value: null,
      error: 'Value must be a whole integer, not a decimal.',
    }
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { value: null, error: 'Value must be a valid integer.' }
  }
  const val = Number(trimmed)
  if (val < -999 || val > 999) {
    return {
      value: null,
      error: 'Value must be between -999 and 999.',
    }
  }
  return { value: val, error: '' }
}
