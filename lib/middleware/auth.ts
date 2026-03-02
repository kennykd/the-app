import { DecodedIdToken } from "firebase-admin/auth";
import { adminAuth } from "@/lib/firebase/firebase-admin";

export async function verifyToken(token: string): Promise<DecodedIdToken> {
  try {
    const decodedToken = await adminAuth.verifyIdToken(token, true);

    return decodedToken;
  } catch (error) {
    console.error("Token verification failed:", error);
    throw new Error("Invalid or expired token");
  }
}