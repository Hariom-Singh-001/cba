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
    // Return the user object with both snake_case (for DB) and camelCase (for consistency)
    return {
      ...user,
      id: user.id,
      username: user.username,
      email: user.email,
      phone: user.phone,
      points: user.points || 0,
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
  try {
    const id = crypto.randomUUID();
    console.log("Saving donation with ID:", id, "Data:", JSON.stringify(data));
    
    await db.query(
      `INSERT INTO blood_donations (id, user_id, name, age, phone, blood_type, donation_date, location, status, abha_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, 
        data.userId || null, 
        data.name || 'Anonymous', 
        data.age || 0, 
        data.phone || 'N/A', 
        data.bloodGroup || 'O+', 
        new Date().toISOString().slice(0, 19).replace('T', ' '), 
        data.city || 'N/A', 
        'Pending',
        data.abhaId || null
      ]
    );

    // Award points to the user for donating
    if (data.userId && data.userId !== 'anonymous') {
      try {
        await db.query(
          `UPDATE users SET points = points + 50 WHERE id = ?`,
          [data.userId]
        );
      } catch (err) {
        console.warn("Failed to update user points:", err);
        // Don't throw, we still want to return the donation result
      }
    }

    return { id, ...data };
  } catch (error) {
    console.error("Error in saveBloodDonation:", error);
    throw error;
  }
}

export async function getAllDonations() {
  const [rows]: any = await db.query(`SELECT * FROM blood_donations ORDER BY donation_date DESC`);
  return rows.map((r: any) => ({
    ...r,
    bloodGroup: r.blood_type,
    city: r.location
  }));
}

// -------------------------------
// RAISE FUND -> CAMPAIGNS
// -------------------------------
export async function saveFundCampaign(data: CampaignInput) {
  try {
    const id = crypto.randomUUID();
    console.log("Saving campaign with ID:", id, "Data size:", JSON.stringify(data).length);
    
    await db.query(
      `INSERT INTO campaigns (id, user_id, title, description, goal_amount, current_amount, category, status, gst_number, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, 
        data.userId || null, 
        data.title, 
        data.description, 
        data.amount, 
        0, 
        'Medical', 
        'Active',
        data.gstNumber || null,
        data.image || null
      ]
    );

    // Award points to the user for starting a campaign
    if (data.userId && data.userId !== 'anonymous') {
      try {
        await db.query(
          `UPDATE users SET points = points + 30 WHERE id = ?`,
          [data.userId]
        );
      } catch (err) {
        console.warn("Failed to update user points for campaign:", err);
      }
    }

    return { id, ...data };
  } catch (error) {
    console.error("Error in saveFundCampaign:", error);
    throw error;
  }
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
  try {
    const id = crypto.randomUUID();
    console.log("Saving equipment request with ID:", id, "Data:", JSON.stringify(data));

    await db.query(
      `INSERT INTO equipment_requests (id, user_id, name, equipment_name, phone, address, quantity, urgency, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, 
        data.userId || null, 
        data.name || 'Anonymous', 
        data.requirement || 'Equipment', 
        data.phone || 'N/A', 
        data.address || 'N/A', 
        1, 
        'Medium', 
        'Pending'
      ]
    );

    // Award points to the user for requesting/donating equipment
    if (data.userId && data.userId !== 'anonymous') {
      try {
        await db.query(
          `UPDATE users SET points = points + 20 WHERE id = ?`,
          [data.userId]
        );
      } catch (err) {
        console.warn("Failed to update user points for equipment:", err);
      }
    }

    return { id, ...data };
  } catch (error) {
    console.error("Error in saveEquipmentRequest:", error);
    throw error;
  }
}

// NEW: Get All Equipment Requests
export async function getAllEquipment() {
  const [rows]: any = await db.query(`SELECT * FROM equipment_requests ORDER BY id DESC`);
  return rows.map((r: any) => ({
    ...r,
    requirement: r.equipment_name,
  }));
}

// -------------------------------
// USER STATS
// -------------------------------
export async function getUserStats(userId: string) {
  const [donations]: any = await db.query(
    `SELECT COUNT(*) as count FROM blood_donations WHERE user_id = ?`,
    [userId]
  );
  
  const [campaigns]: any = await db.query(
    `SELECT COUNT(*) as count FROM campaigns WHERE user_id = ?`,
    [userId]
  );

  return {
    donationCount: donations[0].count,
    campaignCount: campaigns[0].count
  };
}

// -------------------------------
// LEADERBOARD
// -------------------------------
export async function getLeaderboard() {
  const [rows]: any = await db.query(
    `SELECT id, username, points FROM users ORDER BY points DESC LIMIT 10`
  );
  
  // Also get some counts to make it more interesting
  const leaderboard = await Promise.all(rows.map(async (u: any, idx: number) => {
    const stats = await getUserStats(u.id);
    return {
      name: u.username,
      contributions: u.points, // Points as contributions
      rank: idx + 1,
      type: stats.donationCount > stats.campaignCount ? 'blood' : 'funds' // Just a guess for UI
    };
  }));

  return leaderboard;
}

// -------------------------------
// SUCCESS STORIES
// -------------------------------
export async function saveStory(data: StoryInput) {
  const id = crypto.randomUUID();
  await db.query(
    `INSERT INTO stories (id, user_id, title, content, story_type, image_url)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, data.userId || null, data.name, data.story, 'Personal', data.image || null]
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