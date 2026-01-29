export type UserStatus = "Active" | "Inactive" | "Blacklisted" | "Pending";

export type User = {
  id: string;
  organization: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  dateJoined: string; // ISO string
  status: UserStatus;
  balance: string;
  accountNumber: string;
  bank: string;
  tier: number;
  avatarColor?: string;
};

export type Education = {
  level: string;
  employmentStatus: string;
  sector: string;
  duration: string;
  incomeRange: string;
  officeEmail: string;
  loanRepayment: string;
};

export type Guarantor = {
  name: string;
  phone: string;
  email: string;
  relationship: string;
};

export type UserProfile = User & {
  gender: string;
  bvn: string;
  address: string;
  children: number;
  maritalStatus: string;
  residenceType: string;
  education: Education;
  socials: {
    twitter: string;
    facebook: string;
    instagram: string;
  };
  guarantor: Guarantor;
};
