import styles from "./Avatar.module.css";
import { supabase } from "../../services/supabase";

const SIZE_MAP = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
  xl: styles.xl,
};

export function Avatar({
  user,
  size = "md",
}) {
  const initials =
    user?.username?.[0]?.toUpperCase() ?? "?";

  const avatarUrl = user?.avatar_path
    ? supabase.storage
        .from("avatars")
        .getPublicUrl(user.avatar_path)
        .data.publicUrl
    : null;

  const className = `
    ${styles.avatar}
    ${SIZE_MAP[size] ?? SIZE_MAP.md}
  `;

  return (
    <div className={className}>
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={`${user.username}'s avatar`}
          className={styles.image}
        />
      ) : (
        <span className={styles.initials}>
          {initials}
        </span>
      )}
    </div>
  );
}