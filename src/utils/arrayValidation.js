import { ARRAY_CAPACITY } from '../engine/arraySteps.js'

export function isSortedAscending(values) {
  for (let i = 1; i < values.length; i += 1) {
    if (values[i] < values[i - 1]) return false
  }
  return true
}

export function parseArrayInput(
  rawText,
  {
    isSystemGrown = false,
    operation,
    maxLength = 8,
    requiresSorted = false,
  },
) {
  const trimmed = rawText.trim()
  if (!trimmed) {
    if (isSystemGrown) {
      if (operation === 'insert') {
        return { values: [], error: '', isUnsorted: false }
      }
      return {
        values: [],
        error: 'Array is empty. Click Reset array or switch to Insert.',
        isUnsorted: false,
      }
    }
    return {
      values: null,
      error: `Enter 1 to ${maxLength} comma-separated integers.`,
      isUnsorted: false,
    }
  }

  const parts = trimmed.split(',')
  const values = []

  for (const part of parts) {
    const piece = part.trim()
    if (!piece) {
      return {
        values: null,
        error: 'Remove blank entries or extra commas.',
        isUnsorted: false,
      }
    }
    if (/^-?\d+\.\d+$/.test(piece)) {
      return {
        values: null,
        error: 'Decimals are not allowed; use whole integers only.',
        isUnsorted: false,
      }
    }
    if (!/^-?\d+$/.test(piece)) {
      return {
        values: null,
        error: 'Use comma-separated integers only (no text or symbols).',
        isUnsorted: false,
      }
    }
    const num = Number(piece)
    if (num < -999 || num > 999) {
      return {
        values: null,
        error: 'Each integer must be between -999 and 999.',
        isUnsorted: false,
      }
    }
    values.push(num)
  }

  const maxTyped = isSystemGrown ? ARRAY_CAPACITY : maxLength
  if (values.length > maxTyped) {
    return {
      values: null,
      error: isSystemGrown
        ? `Array cannot exceed capacity of ${ARRAY_CAPACITY}.`
        : operation === 'insert'
          ? `Enter at most ${maxLength} integers when typing an array (capacity is ${ARRAY_CAPACITY}).`
          : `Enter at most ${maxLength} integers.`,
      isUnsorted: false,
    }
  }

  if (operation === 'insert' && values.length >= ARRAY_CAPACITY) {
    return {
      values,
      error: `Array is at full capacity (${ARRAY_CAPACITY}/${ARRAY_CAPACITY}). Delete an element or reset the array to insert.`,
      isUnsorted: false,
    }
  }

  if (requiresSorted && !isSortedAscending(values)) {
    return {
      values,
      error:
        'Binary search requires an ascending sorted array so it can safely discard half the elements each step.',
      isUnsorted: true,
    }
  }

  return { values, error: '', isUnsorted: false }
}

export function parseIndexInput(rawText, { operation, arrayLength, required = true }) {
  if (!required || operation === 'traverse') {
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

export function parseValueInput(rawText, { required = true } = {}) {
  if (!required) {
    return { value: null, error: '' }
  }
  const trimmed = rawText.trim()
  if (!trimmed) {
    return { value: null, error: 'Enter an integer between -999 and 999.' }
  }
  if (/^-?\d+\.\d+$/.test(trimmed)) {
    return {
      value: null,
      error: 'Must be a whole integer, not a decimal.',
    }
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { value: null, error: 'Must be a valid integer.' }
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
