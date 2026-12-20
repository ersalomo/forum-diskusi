/**
 * Skenario pengujian VoteButtons
 *
 * - harus menampilkan jumlah vote dan menandai tombol yang aktif
 * - harus memanggil onVote dengan 1 atau -1 ketika tombol yang belum aktif diklik
 * - harus memanggil onVote dengan 0 ketika tombol yang sudah aktif diklik
 * - harus menampilkan alert dan tidak memanggil onVote ketika pengguna belum login
 */
import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VoteButtons from './VoteButtons';

describe('VoteButtons', () => {
  it('should show the vote counts and mark the active button', () => {
    render(<VoteButtons upVotesBy={['user-1', 'user-2']} downVotesBy={['user-3']} authUserId="user-1" onVote={() => {}} />);

    const up = screen.getByRole('button', { name: 'Up-vote' });
    const down = screen.getByRole('button', { name: 'Down-vote' });
    expect(up).toHaveTextContent('2');
    expect(up).toHaveAttribute('aria-pressed', 'true');
    expect(down).toHaveTextContent('1');
    expect(down).toHaveAttribute('aria-pressed', 'false');
  });

  it('should call onVote with the vote type when an inactive button is clicked', async () => {
    const onVote = vi.fn();
    render(<VoteButtons upVotesBy={[]} downVotesBy={[]} authUserId="user-1" onVote={onVote} />);

    await userEvent.click(screen.getByRole('button', { name: 'Up-vote' }));
    await userEvent.click(screen.getByRole('button', { name: 'Down-vote' }));

    expect(onVote.mock.calls).toEqual([[1], [-1]]);
  });

  it('should call onVote with 0 when the active button is clicked', async () => {
    const onVote = vi.fn();
    render(<VoteButtons upVotesBy={['user-1']} downVotesBy={[]} authUserId="user-1" onVote={onVote} />);

    await userEvent.click(screen.getByRole('button', { name: 'Up-vote' }));

    expect(onVote).toHaveBeenCalledWith(0);
  });

  it('should alert and not vote when the user is logged out', async () => {
    vi.stubGlobal('alert', vi.fn());
    const onVote = vi.fn();
    render(<VoteButtons upVotesBy={[]} downVotesBy={[]} onVote={onVote} />);

    await userEvent.click(screen.getByRole('button', { name: 'Up-vote' }));

    expect(alert).toHaveBeenCalled();
    expect(onVote).not.toHaveBeenCalled();
  });
});
