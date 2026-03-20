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
  userId?: string;
  name: string;
  age: number;
  phone: string;
  bloodGroup: string;
  city: string;
  abhaId?: string;
}

// Raise Fund Campaign
export interface CampaignInput {
  userId?: string;
  title: string;
  description: string;
  amount: number;  
  image?: string;  // URL or base64
  gstNumber?: string;
}

// Medical Equipment Request
export interface EquipmentRequestInput {
  userId?: string;
  name: string;
  requirement: string;
  phone: string;
  address: string;
}

// Success Story
export interface StoryInput {
  userId?: string;
  name: string;
  story: string;
  image?: string;
}
