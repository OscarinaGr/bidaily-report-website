import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { useGroupByUser } from "../../hooks/useGroupByUser";
import { useUsersWithoutGroup } from "../../hooks/useUsersWithoutGroup"
import { addMember } from "../../services/groupMembersService";
import errorStringing from "../../utils/errorUtils";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export function AddMember() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const [userId, setUserId] = useState("");

    const mutation = useMutation({
    mutationFn: ({ groupId, userId, role }) =>
        addMember(groupId, userId, role),

    onSuccess: () => {
        queryClient.invalidateQueries({
        queryKey: ["members", group.id],
        });

        queryClient.invalidateQueries({
        queryKey: ["usersWithoutGroup"],
        });

        navigate("/group", { replace: true });
    },
    });

    function handleSubmit(e) {
    e.preventDefault();

    mutation.mutate({
        groupId: group.id,
        userId,
        role: "member",
    });
    }

    const {
        data: currentUser,
        isLoading: currentUserLoading,
        error: currentUserError
    } = useCurrentUser();

    const {
        data: users,
        isLoading: usersLoading,
        error: usersError
    } = useUsersWithoutGroup();

    const {
        data: group,
        isLoading: groupLoading,
        error: groupError
    } = useGroupByUser(currentUser?.id);

    if(currentUserLoading || usersLoading || groupLoading) return <p>Loading...</p>
    if(currentUserError) return <p>currentUserError: {errorStringing(currentUserError)}</p>
    if(usersError) return <p>usersError: {errorStringing(usersError)}</p>
    if(groupError) return <p>groupError: {errorStringing(groupError)}</p>

    return (
        <div>
            <h1>Add Member</h1>
            <form onSubmit={handleSubmit}>
                <select
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                >
                <option value="">Select a user</option>

                {users?.map((user) => (
                    <option
                    key={user.id}
                    value={user.id}
                    >
                    {user.username}
                    </option>
                ))}
                </select>

                <button
                type="submit"
                disabled={mutation.isPending || !userId}
                >
                {mutation.isPending ? "Adding..." : "Add"}
                </button>
                <Link to="/group" className="cancel-button">
                    Cancel
                </Link>
            </form>
        </div>
    )
}