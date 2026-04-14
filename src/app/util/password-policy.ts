/** Matches backend RegisterRequest password pattern (upper, lower, digit, symbol from @$!%*?&). */
export const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export interface PasswordRule {
  id: string;
  label: string;
  test: (p: string) => boolean;
}

export const PASSWORD_RULES: PasswordRule[] = [
  {
    id: 'len',
    label: 'At least 8 characters',
    test: (p) => p.length >= 8,
  },
  {
    id: 'lower',
    label: 'One lowercase letter (a–z)',
    test: (p) => /[a-z]/.test(p),
  },
  {
    id: 'upper',
    label: 'One uppercase letter (A–Z)',
    test: (p) => /[A-Z]/.test(p),
  },
  {
    id: 'num',
    label: 'One number (0–9)',
    test: (p) => /\d/.test(p),
  },
  {
    id: 'sym',
    label: 'One symbol from @ $ ! % * ? &',
    test: (p) => /[@$!%*?&]/.test(p),
  },
  {
    id: 'charset',
    label: 'Only letters, numbers, and those symbols (no spaces)',
    test: (p) => p.length === 0 || /^[A-Za-z\d@$!%*?&]+$/.test(p),
  },
];

export function passwordMeetsAllRules(password: string): boolean {
  return PASSWORD_RULES.every((r) => r.test(password));
}
