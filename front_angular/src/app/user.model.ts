export interface User {
  id?: number;
  login: string;
  passwordHash?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  imageUrl?: string;
  activated?: boolean;
  langKey?: string;
  activationKey?: string;
  resetKey?: string;
  createdBy?: string;
  createdDate?: Date;
  resetDate?: Date;
  lastModifiedBy?: string;
  lastModifiedDate?: Date;
  authorities?: Authority[];
}

export interface Authority {
  name: string;
}
