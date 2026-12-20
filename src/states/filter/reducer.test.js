/**
 * Skenario pengujian categoryFilterReducer
 *
 * - harus mengembalikan string kosong sebagai state awal ketika action tidak dikenal
 * - harus mengembalikan kategori terpilih dari action SET_CATEGORY_FILTER
 */
import { describe, expect, it } from 'vitest';
import categoryFilterReducer from './reducer';
import { setCategoryFilterActionCreator } from './action';

describe('categoryFilterReducer', () => {
  it('should return an empty string as the initial state when given an unknown action', () => {
    expect(categoryFilterReducer(undefined, { type: 'UNKNOWN' })).toBe('');
  });

  it('should return the selected category when given SET_CATEGORY_FILTER', () => {
    expect(categoryFilterReducer('', setCategoryFilterActionCreator('redux'))).toBe('redux');
  });
});
