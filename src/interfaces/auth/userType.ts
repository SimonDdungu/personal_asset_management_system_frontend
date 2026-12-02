export interface UserType {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  gender: string;
}

export interface UserResponse {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  gender: string;
}