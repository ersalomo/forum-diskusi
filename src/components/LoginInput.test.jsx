/**
 * Skenario pengujian LoginInput
 *
 * - harus menampilkan teks yang diketik pada kolom email dan password
 * - harus memanggil onLogin dengan email dan password ketika tombol Masuk diklik
 * - tidak boleh memanggil onLogin ketika kolom masih kosong
 */
import {
  describe, expect, it, vi,
} from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginInput from './LoginInput';

describe('LoginInput', () => {
  it('should show the typed email and password', async () => {
    render(<LoginInput onLogin={() => {}} />);

    await userEvent.type(screen.getByLabelText('Email'), 'budi@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'rahasia');

    expect(screen.getByLabelText('Email')).toHaveValue('budi@example.com');
    expect(screen.getByLabelText('Password')).toHaveValue('rahasia');
  });

  it('should call onLogin with the credentials when the button is clicked', async () => {
    const onLogin = vi.fn();
    render(<LoginInput onLogin={onLogin} />);

    await userEvent.type(screen.getByLabelText('Email'), 'budi@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'rahasia');
    await userEvent.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(onLogin).toHaveBeenCalledWith({ email: 'budi@example.com', password: 'rahasia' });
  });

  it('should not call onLogin when the fields are empty', async () => {
    const onLogin = vi.fn();
    render(<LoginInput onLogin={onLogin} />);

    await userEvent.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(onLogin).not.toHaveBeenCalled();
  });
});
