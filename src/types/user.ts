export type UserRole = "CITIZEN" | "ENUMERATOR" | "MODERATOR";

export interface User {
  id: string;
  phoneNumber: string;
  fullName: string;
  role: UserRole;
  isPhoneVerified: boolean;
  createdAt: string;
}

export interface SessionData {
  userId: string;
  phoneNumber: string;
  fullName: string;
  role: UserRole;
}
