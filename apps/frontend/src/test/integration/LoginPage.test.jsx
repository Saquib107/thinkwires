import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { renderWithProviders } from '../test-utils';
import LoginPage from '../../pages/auth/LoginPage';

describe('LoginPage (Integration with MSW)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders login form fields and branding', () => {
    renderWithProviders(<LoginPage />);

    expect(
      screen.getByPlaceholderText(/name@example\.com/i)
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/enter your password/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /sign in to candidate dashboard/i })
    ).toBeInTheDocument();
  });

  it('validates client-side required fields on empty submit', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);

    const submitBtn = screen.getByRole('button', {
      name: /sign in to candidate dashboard/i,
    });
    await user.click(submitBtn);

    await waitFor(() => {
      expect(
        screen.getByText(/email address is required/i)
      ).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });
  });

  it('submits valid credentials and updates authentication state', async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(<LoginPage />);

    const emailInput = screen.getByPlaceholderText(/name@example\.com/i);
    const passwordInput = screen.getByPlaceholderText(/enter your password/i);
    const submitBtn = screen.getByRole('button', {
      name: /sign in to candidate dashboard/i,
    });

    await user.type(emailInput, 'jane@thinkwires.com');
    await user.type(passwordInput, 'Password123!');
    await user.click(submitBtn);

    await waitFor(() => {
      const state = store.getState().auth;
      expect(state.isAuthenticated).toBe(true);
      expect(state.user.email).toBe('jane@thinkwires.com');
    });
  });

  it('displays error banner when API returns authentication failure', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />);

    const emailInput = screen.getByPlaceholderText(/name@example\.com/i);
    const passwordInput = screen.getByPlaceholderText(/enter your password/i);
    const submitBtn = screen.getByRole('button', {
      name: /sign in to candidate dashboard/i,
    });

    await user.type(emailInput, 'invalid@thinkwires.com');
    await user.type(passwordInput, 'WrongPassword!');
    await user.click(submitBtn);

    await waitFor(() => {
      expect(
        screen.getByText(/invalid email or password/i)
      ).toBeInTheDocument();
    });
  });

  it('rejects non-JSON HTML 200 responses without marking user authenticated', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      headers: { get: () => 'text/html; charset=utf-8' },
      json: async () => {
        throw new SyntaxError("Unexpected token '<'");
      },
    });

    const { store } = renderWithProviders(<LoginPage />);

    await user.type(
      screen.getByPlaceholderText(/name@example\.com/i),
      'jane@thinkwires.com'
    );
    await user.type(
      screen.getByPlaceholderText(/enter your password/i),
      'Password123!'
    );
    await user.click(
      screen.getByRole('button', { name: /sign in to candidate dashboard/i })
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /unexpected non-json response/i
      );
      expect(store.getState().auth.isAuthenticated).toBe(false);
    });
  });

  it('redirects already-authenticated candidate away from /login', async () => {
    renderWithProviders(
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/candidate/dashboard" element={<div>Candidate Dashboard Target</div>} />
      </Routes>,
      {
        initialEntries: ['/login'],
        preloadedState: {
          auth: {
            user: { id: 'cand-1', name: 'Jane', email: 'jane@thinkwires.com' },
            isAuthenticated: true,
            isInitializing: false,
            loading: false,
            error: null,
            successMessage: null,
          },
        },
      }
    );

    await waitFor(() => {
      expect(screen.getByText('Candidate Dashboard Target')).toBeInTheDocument();
    });
  });
});
