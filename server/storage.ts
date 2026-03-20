import { db } from "./db";
import { hash } from "bcrypt"; 
import crypto from "crypto";

import {
  RegisterUser,
  BloodDonation,
  CampaignInput,
  EquipmentRequestInput,
  StoryInput
} from "./types";

// -------------------------------
// USERS
// -------------------------------
export async function createUser(data: RegisterUser) {
  const hashedPassword = await hash(data.password, 10);
  const id = crypto.randomUUID();

  await db.query(
    `INSERT INTO users (id, username, email, password, phone, blood_type, full_name) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [id, data.username, data.email, hashedPassword, data.phone || null, data.bloodType || null, data.username]
  );

  const { password, ...safeUser } = data;
  return { id, ...safeUser };
}

export async function getUserByUsername(username: string) {
  const [rows]: any = await db.query(
    `SELECT * FROM users WHERE username = ?`,
    [username]
  );
  const user = rows[0];
  if (user) {
    // Map database snake_case to camelCase if needed, but safeUser just returns data
    return {
      ...user,
      fullName: user.full_name,
      bloodType: user.blood_type
    };
  }
  return null;
}

// -------------------------------
// BLOOD DONATION FORM
// -------------------------------
export async function saveBloodDonation(data: BloodDonation) {
  const id = crypto.randomUUID();
  await db.query(
    `INSERT INTO blood_donations (id, user_id, blood_type, donation_date, location, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, data.userId || 'anonymous', data.bloodGroup, new Date(), data.city, 'Pending']
  );

  return { id, ...data };
}

// -------------------------------
// RAISE FUND -> CAMPAIGNS
// -------------------------------
export async function saveFundCampaign(data: CampaignInput) {
  const id = crypto.randomUUID();
  await db.query(
    `INSERT INTO campaigns (id, user_id, title, description, goal_amount, current_amount, category, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, data.userId || 'anonymous', data.title, data.description, data.amount, 0, 'Medical', 'Active']
  );

  return { id, ...data };
}

export async function getAllCampaigns() {
  const [rows]: any = await db.query(`SELECT * FROM campaigns`);
  return rows.map((r: any) => ({
    ...r,
    amount: r.goal_amount,
    currentAmount: r.current_amount
  }));
}

export async function getCampaignById(id: string) {
  const [rows]: any = await db.query(
    `SELECT * FROM campaigns WHERE id = ?`,
    [id]
  );
  const r = rows[0];
  if (r) {
    return {
      ...r,
      amount: r.goal_amount,
      currentAmount: r.current_amount
    };
  }
  return null;
}

// -------------------------------
// MEDICAL EQUIPMENT REQUEST
// -------------------------------
export async function saveEquipmentRequest(data: EquipmentRequestInput) {
  const id = crypto.randomUUID();
  await db.query(
    `INSERT INTO equipment_requests (id, user_id, equipment_name, quantity, urgency, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, data.userId || 'anonymous', data.requirement, 1, 'Medium', 'Pending']
  );

  return { id, ...data };
}

// NEW: Get All Equipment Requests
export async function getAllEquipment() {
  const [rows]: any = await db.query(`SELECT * FROM equipment_requests`);
  return rows.map((r: any) => ({
    ...r,
    requirement: r.equipment_name,
    // Add missing fields for frontend
    address: 'N/A', 
    phone: 'N/A',
    name: 'Anonymous'
  }));
}

// -------------------------------
// SUCCESS STORIES
// -------------------------------
export async function saveStory(data: StoryInput) {
  const id = crypto.randomUUID();
  await db.query(
    `INSERT INTO stories (id, user_id, title, content, story_type, image_url)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, data.userId || 'anonymous', data.name, data.story, 'Personal', data.image || null]
  );

  return { id, ...data };
}

export async function getStories() {
  const [rows]: any = await db.query(`SELECT * FROM stories`);
  return rows.map((r: any) => ({
    ...r,
    name: r.title,
    story: r.content,
    image: r.image_url
  }));
}