import { query, safe } from "../lib/supabaseQuery";
import { getCurrentUser } from "./authService";

export async function getUsers() {
  return safe(
    query("profiles")
      .select ("*")
  )
}

export async function getProfile() {
  const user = await getCurrentUser();

  return safe(
    query("profiles")
      .select("*")
      .eq("id", user.id)
      .single()
  );
}

export async function updateProfile(profileData) {
  const user = await getCurrentUser();

  return safe(
    query("profiles")
      .update(profileData)
      .eq("id", user.id)
      .single()
  )
}