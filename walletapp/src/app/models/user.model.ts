export interface User {
  uid: string;
  name: string;
  email: string;
  phoneNumber: string;
  dni: string;
  imageProfile?: string;
  createdAtUtc: string;
  updatedAtUtc: string;
}

/** Body del PUT /api/users/me */
export interface UpdateUserRequest {
  name: string;
  phoneNumber: string;
  dni: string;
  imageProfile: string;
}
