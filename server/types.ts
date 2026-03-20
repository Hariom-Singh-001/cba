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
  name: string;
  age: number;
  phone: string;
  bloodGroup: string;
  city: string;
}

// Raise Fund Campaign
export interface CampaignInput {
  title: string;
  description: string;
  amount: number;  
  image?: string;  // URL or base64
}

// Medical Equipment Request
export interface EquipmentRequestInput {
  name: string;
  requirement: string;
  phone: string;
  address: string;
}

// Success Story
export interface StoryInput {
  name: string;
  story: string;
  image?: string;
}
