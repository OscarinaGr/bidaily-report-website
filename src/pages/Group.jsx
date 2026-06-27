import { Link } from "react-router-dom"
import styles from "./Group.module.css"
import { useCurrentUser } from "../hooks/useCurrentUser"
import { useGroupByUser } from "../hooks/useGroupByUser"
import { useMembersByGroup } from "../hooks/useMembersByGroup"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeMember } from "../services/groupMembersService";
import { useNavigate } from "react-router-dom";
import { deleteGroup } from "../services/groupsService";

import errorStringing from "../utils/errorUtils";

export default function Group() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const removeMutation = useMutation({
    mutationFn: ({ groupId, userId }) =>
        removeMember(groupId, userId),

    onSuccess: (_, variables) => {
        queryClient.invalidateQueries({
        queryKey: ["members", variables.groupId],
        });

        queryClient.invalidateQueries({
        queryKey: ["groupByUser", variables.userId],
        });

        queryClient.invalidateQueries({
        queryKey: ["usersWithoutGroup"],
        });

        // If I left the group myself,
        // go back to the no-group page.
        if (variables.userId === user.id) {
        navigate("/group", { replace: true });
        }
    },

    onError: (err) => {
        console.log(err);
        alert(errorStringing(err));
    },
    });

    const deleteGroupMutation = useMutation({
    mutationFn: (groupId) => deleteGroup(groupId),

    onSuccess: () => {
        queryClient.invalidateQueries({
        queryKey: ["groupByUser", user.id],
        });

        queryClient.invalidateQueries({
        queryKey: ["members", group.id],
        });

        queryClient.invalidateQueries({
        queryKey: ["usersWithoutGroup"],
        });

        navigate("/group", { replace: true });
    },

    onError: (err) => {
        console.log(err);
        alert(errorStringing(err));
    },
    });

    
    const {
        data: user,
        isLoading: userLoading,
        error: userError,
    } = useCurrentUser();
    const {
        data: group,
        isLoading: groupLoading,
        error: groupError,
    } = useGroupByUser(user?.id);
    const {
        data: members,
        isLoading: membersLoading,
        error: membersError,
    } = useMembersByGroup(group?.id);

    const isOwner = user?.id === group?.owner_id;

    if(userLoading || groupLoading || membersLoading) return <p>Loading...</p>
    if(userError) return <p>userError: {errorStringing(userError)}</p>
    if(groupError) return <p>groupError: {errorStringing(groupError)}</p>
    if(membersError) return <p>membersError: {errorStringing(membersError)}</p>

    function handleTrash(memberUserId) {
        const leavingSelf = memberUserId === user.id;

        const confirmed = window.confirm(
            leavingSelf
            ? "Are you sure you want to leave this group?"
            : "Remove this member from the group?"
        );

        if (!confirmed) return;

        removeMutation.mutate({
            groupId: group.id,
            userId: memberUserId,
        });
        }

    function handleDeleteGroup() {
        const confirmed = window.confirm(
            "Delete this group? This cannot be undone."
        );

        if (!confirmed) return;

        deleteGroupMutation.mutate(group.id);
    }

    return <div>
        {group? (
            <div className={styles.groupCard}>
                <div className={styles.header}>
                    <h1>{group.name}</h1>
                    <p>Description:</p>
                    <p>{group.description}</p>
                </div>

                <div className={styles.members}>
                    <p>Members:</p>
                    <ul>
                        {members?.map((member) => {
                            const canRemove =
                            (isOwner && member.user_id !== user.id) ||
                            (!isOwner && member.user_id === user.id);

                            return (
                            <li key={member.user_id}>
                                {member.profiles.username}

                                {canRemove && (
                                <button
                                className={styles.trash}
                                onClick={() => handleTrash(member.user_id)}
                                disabled={removeMutation.isPending}
                                title={
                                    member.user_id === user.id
                                    ? "Leave Group"
                                    : "Remove Member"
                                }
                                >
                                {member.user_id === user.id
                                    ? "Leave"
                                    : "Remove"}
                                </button>
                                )}
                            </li>
                            );
                        })}
                    </ul>
                </div>

                {isOwner&& (<div className={styles.ownerOnly}>
                    <Link className={styles.addMember} to="/group/add-member">
                        Add A Member
                    </Link>
                    <Link className={styles.editGroup} to={`/group/edit/${group?.id}`}>
                        Edit Group
                    </Link>
                    <button
                    className={styles.deleteGroup}
                    onClick={handleDeleteGroup}
                    disabled={deleteGroupMutation.isPending}
                    >
                    {deleteGroupMutation.isPending
                        ? "Deleting..."
                        : "Delete Group"}
                    </button>
                </div>)}
            </div>
        ) : (
        <div className={styles.noGroup}>
            <p>You are not in any group</p>
            <Link className={styles.makeGroup} to="/group/add">
                Make A Group
            </Link>
            <p>Wait for a friend to invite you, or enjoy the app solo for now!</p>
            <p>No join requests yet, sorry! XD</p>
            <p>Best experienced with accountability groups. 😉</p>
        </div>)}
    </div>
}