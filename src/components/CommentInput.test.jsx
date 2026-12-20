/**
 * Skenario pengujian CommentInput
 *
 * - harus mengirim isi komentar lalu mengosongkan kolom ketika pengiriman berhasil
 * - harus mempertahankan isi komentar ketika pengiriman gagal
 */
import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CommentInput from './CommentInput';

describe('CommentInput', () => {
  it('should submit the comment and clear the field when it succeeds', async () => {
    const onSubmit = vi.fn().mockResolvedValue(true);
    render(<CommentInput onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText('Beri komentar'), 'Setuju!');
    await userEvent.click(screen.getByRole('button', { name: 'Kirim' }));

    expect(onSubmit).toHaveBeenCalledWith('Setuju!');
    await waitFor(() => expect(screen.getByLabelText('Beri komentar')).toHaveValue(''));
  });

  it('should keep the comment when submitting fails', async () => {
    const onSubmit = vi.fn().mockResolvedValue(false);
    render(<CommentInput onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText('Beri komentar'), 'Setuju!');
    await userEvent.click(screen.getByRole('button', { name: 'Kirim' }));

    expect(onSubmit).toHaveBeenCalled();
    expect(screen.getByLabelText('Beri komentar')).toHaveValue('Setuju!');
  });
});
