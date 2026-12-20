/**
 * Skenario pengujian alur login
 *
 * - harus menampilkan halaman login dengan benar
 * - harus tetap di halaman login ketika email kosong
 * - harus menampilkan alert ketika email atau password salah
 * - harus menampilkan beranda dan nama pengguna ketika login berhasil
 *
 * API dimock dengan cy.intercept agar hasil tidak bergantung pada server dan akun asli.
 */
const API = 'https://forum-api.dicoding.dev/v1';
const success = (data) => ({ status: 'success', message: 'ok', data });

describe('Login flow', () => {
  beforeEach(() => {
    cy.intercept('GET', `${API}/users`, success({ users: [] }));
    cy.intercept('GET', `${API}/threads`, success({ threads: [] }));
    cy.visit('/login');
  });

  it('should display the login page correctly', () => {
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');
    cy.get('button').contains(/^Masuk$/).should('be.visible');
  });

  it('should stay on the login page when the email is empty', () => {
    cy.get('input[type="password"]').type('rahasia');
    cy.get('button').contains(/^Masuk$/).click();

    cy.get('input[type="email"]:invalid').should('exist');
    cy.location('pathname').should('eq', '/login');
  });

  it('should display an alert when the email or password is wrong', () => {
    cy.intercept('POST', `${API}/login`, {
      statusCode: 401,
      body: { status: 'fail', message: 'email or password is wrong', data: {} },
    });
    const onAlert = cy.stub().as('alert');
    cy.on('window:alert', onAlert);

    cy.get('input[type="email"]').type('budi@example.com');
    cy.get('input[type="password"]').type('salah123');
    cy.get('button').contains(/^Masuk$/).click();

    cy.get('@alert').should('have.been.calledWith', 'email or password is wrong');
    cy.location('pathname').should('eq', '/login');
  });

  it('should display the homepage when the email and password are correct', () => {
    cy.intercept('POST', `${API}/login`, success({ token: 'token-1' })).as('login');
    cy.intercept('GET', `${API}/users/me`, success({
      user: {
        id: 'user-1', name: 'Budi', email: 'budi@example.com', avatar: 'data:,',
      },
    }));

    cy.get('input[type="email"]').type('budi@example.com');
    cy.get('input[type="password"]').type('rahasia');
    cy.get('button').contains(/^Masuk$/).click();

    cy.wait('@login').its('request.body').should('deep.equal', {
      email: 'budi@example.com', password: 'rahasia',
    });
    cy.location('pathname').should('eq', '/');
    cy.contains('Budi').should('be.visible');
    cy.contains('button', 'Keluar').should('be.visible');
  });
});
