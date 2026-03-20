import { db } from "./db";
import { hash } from "bcrypt"; 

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

  const [rows]: any = await db.query(
    `INSERT INTO users (username, email, password, phone, bloodType) 
     VALUES (?, ?, ?, ?, ?)`,
    [data.username, data.email, hashedPassword, data.phone || null, data.bloodType || null]
  );

  const { password, ...safeUser } = data;
  return { id: rows.insertId, ...safeUser };
}

export async function getUserByUsername(username: string) {
  const [rows]: any = await db.query(
    `SELECT * FROM users WHERE username = ?`,
    [username]
  );
  return rows[0];
}

// -------------------------------
// BLOOD DONATION FORM
// -------------------------------
export async function saveBloodDonation(data: BloodDonation) {
  const [rows]: any = await db.query(
    `INSERT INTO blood_donations (user_id, name, age, phone, bloodGroup, city)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [data.userId || null, data.name, data.age, data.phone, data.bloodGroup, data.city]
  );

  return { id: rows.insertId, ...data };
}

// -------------------------------
// RAISE FUND -> CAMPAIGNS
// -------------------------------
export async function saveFundCampaign(data: CampaignInput) {
  const [rows]: any = await db.query(
    `INSERT INTO campaigns (user_id, title, description, amount, image)
     VALUES (?, ?, ?, ?, ?)`,
    [data.userId || null, data.title, data.description, data.amount, data.image || null]
  );

  return { id: rows.insertId, ...data };
}

export async function getAllCampaigns() {
  const [rows]: any = await db.query(`SELECT * FROM campaigns`);
  return rows;
}

export async function getCampaignById(id: number) {
  const [rows]: any = await db.query(
    `SELECT * FROM campaigns WHERE id = ?`,
    [id]
  );
  return rows[0];
}

// -------------------------------
// MEDICAL EQUIPMENT REQUEST
// -------------------------------
export async function saveEquipmentRequest(data: EquipmentRequestInput) {
  const [rows]: any = await db.query(
    `INSERT INTO equipment_requests (user_id, name, requirement, phone, address)
     VALUES (?, ?, ?, ?, ?)`,
    [data.userId || null, data.name, data.requirement, data.phone, data.address]
  );

  return { id: rows.insertId, ...data };
}

// NEW: Get All Equipment Requests
export async function getAllEquipment() {
  const [rows]: any = await db.query(`SELECT * FROM equipment_requests`);
  return rows;
}

// -------------------------------
// SUCCESS STORIES
// -------------------------------
export async function saveStory(data: StoryInput) {
  const [rows]: any = await db.query(
    `INSERT INTO stories (user_id, name, story, image)
     VALUES (?, ?, ?, ?)`,
    [data.userId || null, data.name, data.story, data.image || null]
  );

  return { id: rows.insertId, ...data };
}

export async function getStories() {
  const [rows]: any = await db.query(`SELECT * FROM stories`);
  return rows;
}