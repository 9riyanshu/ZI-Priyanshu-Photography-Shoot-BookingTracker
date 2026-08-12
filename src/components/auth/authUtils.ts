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
  let removed: string[] = [];
  try {
    const r = localStorage.getItem('shootflow_removed_accounts');
    if (r) removed = JSON.parse(r);
  } catch (e) {}

  try {
    const saved = localStorage.getItem('shootflow_registered_accounts');
    let accounts: RegisteredAccount[] = [...DEFAULT_ACCOUNTS];
    
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        accounts = [...DEFAULT_ACCOUNTS, ...parsed];
      }
    }

    const map = new Map<string, UserRole>();
    accounts.forEach((a) => map.set(a.email.toLowerCase().trim(), a.role));
    
    const result = Array.from(map.entries()).map(([email, role]) => ({ email, role }));
    
    // Filter out removed
    return result.filter(a => !removed.includes(a.email.toLowerCase().trim()));
  } catch (e) {
    // Ignore storage errors
  }
  return DEFAULT_ACCOUNTS.filter(a => !removed.includes(a.email.toLowerCase().trim()));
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

export const deleteAccountEmail = (email: string): void => {
  const normalized = email.toLowerCase().trim();
  if (!normalized) return;

  // Add to permanently removed accounts
  try {
    let removed: string[] = [];
    const r = localStorage.getItem('shootflow_removed_accounts');
    if (r) removed = JSON.parse(r);
    if (!removed.includes(normalized)) {
      removed.push(normalized);
      localStorage.setItem('shootflow_removed_accounts', JSON.stringify(removed));
    }
  } catch (e) {}

  const accounts = getRegisteredAccounts().filter(a => a.email.toLowerCase().trim() !== normalized);
  try {
    localStorage.setItem('shootflow_registered_accounts', JSON.stringify(accounts));
  } catch (e) {
    // Ignore storage errors
  }
};

