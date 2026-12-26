import type { UserRole } from "../../types/contracts";

export interface SeedUser {
  email: string;
  password: string;
  role: UserRole;
}

export const seedUsersData: SeedUser[] = [
  {
    email: "admin@medical-system.com",
    password: "Admin_123",
    role: "ADMIN",
  },
  {
    email: "viewer@medical-system.com",
    password: "User_1234",
    role: "USER",
  },
];
