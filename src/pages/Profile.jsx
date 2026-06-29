import { useProfile } from "../hooks/useProfile";
import styles from "./Profile.module.css";
import { updateProfile } from "../services/profilesService";
import { useState } from "react";
import ProfileForm from "../components/profiles/ProfileForm";
import { Loading } from "../components/common/Loading";
import { ErrorMessage } from "../components/common/ErrorMessage";

export default function Profile() {
  const {
    profile,
    loading,
    error,
    refetch,
  } = useProfile();

  const [isEditing, setIsEditing] =
    useState(false);

  async function handleSave(form) {
    await updateProfile(form);
    await refetch();
    setIsEditing(false);
  }

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorMessage error={error} />
    );
  }

  if (isEditing) {
    return (
      <ProfileForm
        profile={profile}
        onSave={handleSave}
        onCancel={() =>
          setIsEditing(false)
        }
      />
    );
  }

  return (
    <div className={styles.profilePage}>
      <h1>Profile</h1>

      <header
        className={styles.profileHeader}
      >
        <div>
          <h2>{profile.username}</h2>

          <p>
            Bio: {profile.bio}
          </p>

          <p>
            Role: {profile.role}
          </p>
        </div>

        <button
          onClick={() =>
            setIsEditing(true)
          }
        >
          Edit Profile
        </button>
      </header>
    </div>
  );
}