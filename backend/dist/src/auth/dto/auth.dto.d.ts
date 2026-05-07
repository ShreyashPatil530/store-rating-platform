import { Role } from '@prisma/client';
export declare class SignupDto {
    name: string;
    email: string;
    password: string;
    address?: string;
    role?: Role;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class ChangePasswordDto {
    oldPassword: string;
    newPassword: string;
}
