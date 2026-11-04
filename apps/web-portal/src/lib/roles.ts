const ADMIN_ROLES = [
  "ROLE_SUPER_ADMIN",
  "SUPER_ADMIN",
  "ROLE_SUPERADMIN",
  "SUPERADMIN",
  "ROLE_ADMIN",
  "ADMIN",
];

/** Satu sumber kebenaran untuk menentukan apakah sebuah role adalah admin. */
export function isAdminRole(role?: string | null): boolean {
  return !!role && ADMIN_ROLES.includes(role.toUpperCase());
}
