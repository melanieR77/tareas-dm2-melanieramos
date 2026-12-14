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
