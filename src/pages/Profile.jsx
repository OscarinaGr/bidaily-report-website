import { useProfile } from "../hooks/useProfile";
import { useState } from "react";
import errorStringing from "../utils/errorUtils";
import styles from "./Profile.module.css"
import { updateProfile } from "../services/profilesService";

export default function Profile() {
    const { profile, loading, error, refetch } = useProfile();
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({
        username: "",
        bio: "",
    });

    function startEditing() {
        setForm({
            username: profile.username ?? "",
            bio: profile.bio ?? "",
        });
        setIsEditing(true);
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        await updateProfile(form);
        await refetch();
        setIsEditing(false);
    }

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error: {errorStringing(error)}</p>

    if (isEditing) {
        return (
            <form className={styles.profileForm} onSubmit={handleSubmit}>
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

                <button type="submit">Save</button>
                <button type="button" onClick={() => setIsEditing(false)}>
                    Cancel
                </button>
            </form>
        );
        }

    return (
        <div className={styles.profilePage}>
            <h1>Profile</h1>
            <header className={styles.profileHeader}>
                {/* <img
                className="profile-avatar"
                src="/default-avatar.png"
                alt="Profile avatar"
                /> */}

                <div>
                <h2>{profile.username}</h2>
                <p>Bio: {profile.bio}</p>
                <p>Role: {profile.role}</p>
                {/* <p>@carin</p>
                <p>Building Bidaily Report 🚀</p> */}
                </div>

                <button onClick={startEditing}>Edit Profile</button>
            </header>

            {/* <section className={styles.profileStats}>
                <div>
                <h3>32</h3>
                <p>Reports</p>
                </div>

                <div>
                <h3>5</h3>
                <p>Goals</p>
                </div>

                <div>
                <h3>18</h3>
                <p>Days Active</p>
                </div>
            </section> */}

            {/* <section className="profile-about">
                <h2>About</h2>
                <p>
                Student developer building a daily reporting platform for teams and
                friends.
                </p>
            </section>

            <section className="profile-goals">
                <h2>Current Goals</h2>
                {Goal cards here}
            </section>

            <section className="profile-recent-activity">
                <h2>Recent Activity</h2>
                {Recent reports here}
            </section> */}
        </div>
  );
}