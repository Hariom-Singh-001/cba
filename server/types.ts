export interface RegisterUser {
  username: string;
  email: string;
  password: string;
  phone?: string;
  bloodType?: string;
}

export interface LoginUser {
  username: string;
  password: string;
}

// Blood Donation Form
export interface BloodDonation {
  userId?: number;
  name: string;
  age: number;
  phone: string;
  bloodGroup: string;
  city: string;
}

// Raise Fund Campaign
export interface CampaignInput {
  userId?: number;
  title: string;
  description: string;
  amount: number;  
  image?: string;  // URL or base64
}

// Medical Equipment Request
export interface EquipmentRequestInput {
  userId?: number;
  name: string;
  requirement: string;
  phone: string;
  address: string;
}

// Success Story
export interface StoryInput {
  userId?: number;
  name: string;
  story: string;
  image?: string;
}
