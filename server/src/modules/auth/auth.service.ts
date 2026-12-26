import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../../config/env";
import type { AuthResponse, AuthUser, UserRole } from "../../types/contracts";
import { ConflictError, UnauthorizedError } from "../../utils/app-error";
import { UserModel } from "./user.model";
import type { LoginBody, RegisterBody } from "./auth.validation";

export interface JwtPayloadData {
  sub: string;
  email: string;
  role: UserRole;
}

const SALT_ROUNDS = 10;

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

export async function comparePassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signAuthToken(payload: JwtPayloadData): string {
  const options: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
  };
  return jwt.sign(payload, env.JWT_SECRET, options);
}

export function verifyAuthToken(token: string): JwtPayloadData {
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayloadData;
    if (!decoded || !decoded.sub || !decoded.email || !decoded.role) {
      throw new UnauthorizedError("Invalid authentication token");
    }
    return decoded;
  } catch (err) {
    if (err instanceof UnauthorizedError) throw err;
    throw new UnauthorizedError("Invalid or expired authentication token");
  }
}

export class AuthService {
  async login(input: LoginBody): Promise<AuthResponse> {
    const user = await UserModel.findOne({ email: input.email.toLowerCase() })
      .select("+password")
      .lean();

    if (!user || !user.isActive) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const isMatch = await comparePassword(input.password, user.password);
    if (!isMatch) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const authUser: AuthUser = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    const token = signAuthToken({
      sub: authUser.id,
      email: authUser.email,
      role: authUser.role,
    });

    return {
      token,
      email: authUser.email,
      role: authUser.role,
      user: authUser,
    };
  }

  async register(
    input: RegisterBody,
    requester?: AuthUser,
  ): Promise<AuthResponse> {
    const existing = await UserModel.exists({ email: input.email.toLowerCase() });
    if (existing) {
      throw new ConflictError("An account with this email already exists");
    }

    // Security rule: only an existing ADMIN can create another ADMIN account
    const assignedRole: UserRole =
      input.role === "ADMIN" && requester?.role === "ADMIN" ? "ADMIN" : "USER";

    const passwordHash = await hashPassword(input.password);
    const created = await UserModel.create({
      email: input.email.toLowerCase(),
      password: passwordHash,
      role: assignedRole,
      isActive: true,
    });

    const authUser: AuthUser = {
      id: created._id.toString(),
      email: created.email,
      role: created.role,
    };

    const token = signAuthToken({
      sub: authUser.id,
      email: authUser.email,
      role: authUser.role,
    });

    return {
      token,
      email: authUser.email,
      role: authUser.role,
      user: authUser,
    };
  }

  async getCurrentUser(userId: string): Promise<AuthUser> {
    const user = await UserModel.findById(userId).lean();
    if (!user || !user.isActive) {
      throw new UnauthorizedError("User account not found or inactive");
    }
    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    };
  }
}

export const authService = new AuthService();
