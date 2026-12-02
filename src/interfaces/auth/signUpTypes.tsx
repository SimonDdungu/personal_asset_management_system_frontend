import { GENDER } from "@/src/constants/auth/gender";

export interface CreateUserRequest {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    password: string;
    gender: GENDER;
}

export type signupTypes = CreateUserRequest;