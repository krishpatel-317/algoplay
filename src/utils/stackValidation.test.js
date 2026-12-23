import { describe, expect, it } from 'vitest'
import { parseStackInput } from './stackValidation.js'

describe('parseStackInput', () => {
  it('accepts empty input and 1 to 5 integers within -999..999', () => {
    expect(parseStackInput('')).toEqual({ values: [], error: '' })
    expect(parseStackInput('   ')).toEqual({ values: [], error: '' })
    expect(parseStackInput('10, -999, 0, 20, 999')).toEqual({
      values: [10, -999, 0, 20, 999],
      error: '',
    })
  })

  it('rejects more than capacity, trailing commas, decimals, text, and out-of-range numbers', () => {
    expect(parseStackInput('1, 2, 3, 4, 5, 6').error).toMatch(/at most 5/)
    expect(parseStackInput('10, ').error).toMatch(/blank/)
    expect(parseStackInput('10, 2.5').error).toMatch(/Decimals/)
    expect(parseStackInput('10, abc').error).toMatch(/integers only/)
    expect(parseStackInput('1000').error).toMatch(/-999 and 999/)
  })
})
