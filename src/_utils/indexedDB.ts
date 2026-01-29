import { openDB, DBSchema, IDBPDatabase } from "idb";
import { UserProfile } from "@/_types/user";

interface UserDB extends DBSchema {
  users: {
    key: string;
    value: UserProfile;
  };
}

const DB_NAME = "lendsqr-users-db";
const STORE_NAME = "users";
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<UserDB>> | null = null;

function getDB(): Promise<IDBPDatabase<UserDB>> {
  if (!dbPromise) {
    dbPromise = openDB<UserDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      },
    });
  }
  return dbPromise;
}

export async function cacheUser(user: UserProfile): Promise<void> {
  try {
    const db = await getDB();
    await db.put(STORE_NAME, user);
  } catch (error) {
    console.error("Failed to cache user:", error);
  }
}

export async function getCachedUser(id: string): Promise<UserProfile | null> {
  try {
    const db = await getDB();
    const user = await db.get(STORE_NAME, id);
    return user || null;
  } catch (error) {
    console.error("Failed to get cached user:", error);
    return null;
  }
}

export async function clearUserCache(): Promise<void> {
  try {
    const db = await getDB();
    await db.clear(STORE_NAME);
  } catch (error) {
    console.error("Failed to clear cache:", error);
  }
}
