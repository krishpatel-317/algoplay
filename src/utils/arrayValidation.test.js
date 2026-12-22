import { describe, expect, it } from 'vitest'
import {
  isSortedAscending,
  parseArrayInput,
  parseIndexInput,
  parseValueInput,
} from './arrayValidation.js'

describe('parseArrayInput', () => {
  it('accepts 1 to 8 integers within -999..999', () => {
    expect(parseArrayInput('10, 20, -999, 999', { operation: 'access' })).toEqual({
      values: [10, 20, -999, 999],
      error: '',
      isUnsorted: false,
    })
  })

  it('rejects blanks, trailing commas, decimals, text, and out-of-range numbers', () => {
    expect(parseArrayInput('   ', { operation: 'access' }).error).toMatch(/1 to 8/)
    expect(parseArrayInput('10, ', { operation: 'access' }).error).toMatch(/blank/)
    expect(parseArrayInput('10, 2.5', { operation: 'access' }).error).toMatch(/Decimals/)
    expect(parseArrayInput('10, abc', { operation: 'access' }).error).toMatch(/integers only/)
    expect(parseArrayInput('1000', { operation: 'access' }).error).toMatch(/-999 and 999/)
    expect(parseArrayInput('-1000', { operation: 'access' }).error).toMatch(/-999 and 999/)
  })

  it('caps typed input at 8 while allowing 9-10 for system-grown arrays', () => {
    const nine = '1, 2, 3, 4, 5, 6, 7, 8, 9'
    const ten = '1, 2, 3, 4, 5, 6, 7, 8, 9, 10'

    expect(parseArrayInput(nine, { isSystemGrown: false, operation: 'insert' }).error).toMatch(/at most 8/)
    expect(parseArrayInput(nine, { isSystemGrown: true, operation: 'insert' })).toEqual({
      values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      error: '',
      isUnsorted: false,
    })
    expect(parseArrayInput(ten, { isSystemGrown: true, operation: 'insert' }).error).toMatch(/full capacity/)
    expect(parseArrayInput(ten, { isSystemGrown: true, operation: 'access' })).toEqual({
      values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      error: '',
      isUnsorted: false,
    })
  })

  it('flags unsorted arrays when requiresSorted is enabled', () => {
    const res = parseArrayInput('30, 10, 20', {
      operation: 'binary-search',
      requiresSorted: true,
    })
    expect(res.isUnsorted).toBe(true)
    expect(res.values).toEqual([30, 10, 20])
    expect(res.error).toMatch(/sorted/i)

    expect(isSortedAscending([10, 10, 20])).toBe(true)
    expect(isSortedAscending([10, 5, 20])).toBe(false)
  })
})

describe('parseIndexInput', () => {
  it('validates index bounds per operation', () => {
    expect(parseIndexInput('4', { operation: 'access', arrayLength: 5 })).toEqual({
      value: 4,
      error: '',
    })
    expect(parseIndexInput('5', { operation: 'access', arrayLength: 5 }).error).toMatch(/0 and 4/)
    expect(parseIndexInput('5', { operation: 'insert', arrayLength: 5 })).toEqual({
      value: 5,
      error: '',
    })
    expect(parseIndexInput('6', { operation: 'insert', arrayLength: 5 }).error).toMatch(/0 and 5/)
    expect(parseIndexInput('1.5', { operation: 'delete', arrayLength: 5 }).error).toMatch(/decimal/)
    expect(parseIndexInput('', { operation: 'delete', arrayLength: 5 }).error).toMatch(/Enter an index/)
  })
})

describe('parseValueInput', () => {
  it('validates integer bounds for insert value and search target', () => {
    expect(parseValueInput('25')).toEqual({
      value: 25,
      error: '',
    })
    expect(parseValueInput('2.5').error).toMatch(/decimal/)
    expect(parseValueInput('abc').error).toMatch(/valid integer/)
    expect(parseValueInput('1000').error).toMatch(/-999 and 999/)
  })
})
