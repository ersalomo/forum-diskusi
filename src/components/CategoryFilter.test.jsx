/**
 * Skenario pengujian CategoryFilter
 *
 * - harus menampilkan semua kategori dan menandai kategori terpilih
 * - harus memanggil onSelect dengan kategori yang diklik
 * - harus memanggil onSelect dengan string kosong ketika kategori terpilih diklik lagi
 */
import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CategoryFilter from './CategoryFilter';

const categories = ['redux', 'react'];

describe('CategoryFilter', () => {
  it('should show every category and mark the selected one', () => {
    render(<CategoryFilter categories={categories} selected="redux" onSelect={() => {}} />);

    expect(screen.getByRole('button', { name: '#redux' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: '#react' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('should call onSelect with the clicked category', async () => {
    const onSelect = vi.fn();
    render(<CategoryFilter categories={categories} selected="" onSelect={onSelect} />);

    await userEvent.click(screen.getByRole('button', { name: '#react' }));

    expect(onSelect).toHaveBeenCalledWith('react');
  });

  it('should clear the filter when the selected category is clicked again', async () => {
    const onSelect = vi.fn();
    render(<CategoryFilter categories={categories} selected="redux" onSelect={onSelect} />);

    await userEvent.click(screen.getByRole('button', { name: '#redux' }));

    expect(onSelect).toHaveBeenCalledWith('');
  });
});
