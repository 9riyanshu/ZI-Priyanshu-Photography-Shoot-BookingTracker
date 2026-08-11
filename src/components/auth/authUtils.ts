export type UserRole = 'PHOTOGRAPHER' | 'CLIENT';

export interface RegisteredAccount {
  email: string;
  role: UserRole;
}

const DEFAULT_ACCOUNTS: RegisteredAccount[] = [
  { email: 'admin@shootflow.com', role: 'PHOTOGRAPHER' },
  { email: 'alex@shootflow.com', role: 'PHOTOGRAPHER' },
  { email: 'client@shootflow.com', role: 'CLIENT' },
  { email: 'sarah@shootflow.com', role: 'CLIENT' },
];

export const getRegisteredAccounts = (): RegisteredAccount[] => {
  try {
    const saved = localStorage.getItem('shootflow_registered_accounts');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const map = new Map<string, UserRole>();
        DEFAULT_ACCOUNTS.forEach((a) => map.set(a.email.toLowerCase().trim(), a.role));
        parsed.forEach((a: any) => {
          if (a && a.email && a.role) {
            map.set(a.email.toLowerCase().trim(), a.role);
          }
        });
        return Array.from(map.entries()).map(([email, role]) => ({ email, role }));
      }
    }
  } catch (e) {
    // Ignore storage errors
  }
  return DEFAULT_ACCOUNTS;
};

export const getRegisteredEmails = (): string[] => {
  return getRegisteredAccounts().map((a) => a.email);
};

export const isExistingEmail = (email: string): boolean => {
  const normalized = email.toLowerCase().trim();
  if (!normalized) return false;
  const accounts = getRegisteredAccounts();
  return accounts.some((a) => a.email.toLowerCase().trim() === normalized);
};

export const getUserRoleByEmail = (email: string): UserRole | null => {
  const normalized = email.toLowerCase().trim();
  if (!normalized) return null;
  const accounts = getRegisteredAccounts();
  const match = accounts.find((a) => a.email.toLowerCase().trim() === normalized);
  return match ? match.role : null;
};

export const registerEmail = (email: string, role: UserRole): void => {
  const normalized = email.toLowerCase().trim();
  if (!normalized) return;
  const accounts = getRegisteredAccounts();
  const existingIdx = accounts.findIndex((a) => a.email.toLowerCase().trim() === normalized);

  if (existingIdx >= 0) {
    accounts[existingIdx].role = role;
  } else {
    accounts.push({ email: normalized, role });
  }

  try {
    localStorage.setItem('shootflow_registered_accounts', JSON.stringify(accounts));
  } catch (e) {
    // Ignore storage errors
  }
};
