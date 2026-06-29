import { useState } from "react";
import styles from "./ProfileForm.module.css";

export default function ProfileForm({
  profile,
  onSave,
  onCancel,
}) {
  const [form, setForm] = useState({
    username: profile.username ?? "",
    bio: profile.bio ?? "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await onSave(form);
  }

  return (
    <form
      className={styles.profileForm}
      onSubmit={handleSubmit}
    >
      <p>Username</p>
      <input
        name="username"
        value={form.username}
        onChange={handleChange}
      />

      <p>Bio</p>
      <textarea
        name="bio"
        value={form.bio}
        onChange={handleChange}
      />

      {/* Avatar upload goes here later */}
      {/* <Avatar user={profile} size="xl" />
      <input
        type="file"
        accept="image/*"
      /> */}

      <button type="submit">
        Save
      </button>

      <button
        type="button"
        onClick={onCancel}
      >
        Cancel
      </button>
    </form>
  );
}