/**
 * @file src/utils/validation.js
 * @description Pure validation helpers for Login and Register forms.
 * Returns field-level error strings (empty object = valid).
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAuthForm({ mode, name, email, password }) {
  const errors = {};

  if (mode === 'register') {
    if (!name || !name.trim()) {
      errors.name = 'NAME IS REQUIRED';
    } else if (name.trim().length < 2) {
      errors.name = 'MINIMUM 2 CHARACTERS';
    }
  }

  if (!email || !email.trim()) {
    errors.email = 'EMAIL IS REQUIRED';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'INVALID EMAIL FORMAT';
  }

  if (!password) {
    errors.password = 'PASSWORD IS REQUIRED';
  } else if (password.length < 6) {
    errors.password = 'MINIMUM 6 CHARACTERS';
  }

  return errors;
}
