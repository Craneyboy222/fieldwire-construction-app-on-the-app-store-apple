export const FORM_CONFIG = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 50
    },
    password: {
      minLength: 8,
      requiresNumber: true,
      requiresSpecialChar: true
    },
    email: {
      format: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    }
  },
  errorMessages: {
    requiredField: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    passwordTooShort: 'Password must be at least 8 characters long.',
    passwordRequiresNumber: 'Password must include at least one number.',
    passwordRequiresSpecialChar: 'Password must include at least one special character.'
  }
};