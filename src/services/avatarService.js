import { supabase } from "./supabase";
import { safe } from "./safe";

export async function uploadAvatar(userId, file) {
  const extension =
    file.name.split(".").pop()?.toLowerCase() ??
    "webp";

  const path =
    `${userId}/avatar.${extension}`;

  const { data, error } =
    await supabase.storage
      .from("avatars")
      .upload(path, file, {
        upsert: true,
      });

  if (error) throw error;

  await updateAvatarPath(
    userId,
    data.path
  );

  return data.path;
}

async function updateAvatarPath(
  userId,
  avatarPath
) {
  return safe(
    supabase
      .from("profiles")
      .update({
        avatar_path: avatarPath,
      })
      .eq("id", userId)
  );
}