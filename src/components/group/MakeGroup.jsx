import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { GroupForm } from "./GroupForm";
import { createGroup } from "../../services/groupsService";
import { addMember } from "../../services/groupMembersService";

export function MakeGroup() {
    const user = useCurrentUser();
    const navigate = useNavigate();

    async function handleSubmit(form) {
        if (!user) return;

        const group = await createGroup({
            name: form.name,
            description: form.description,
            visibility: form.visibility
        }, user.id);

        await addMember(group.id, user.id, "owner");

        navigate("/group", { replace: true })
    }

    if (!user) return <p>Loading...</p>

    return(
        <div>
            <h1>Make Group</h1>
            <GroupForm
                initialValues={{
                    name: "",
                    description: "",
                    visibility: "private"
                }}
                onSubmit={handleSubmit}
                submitLabel="Save"
            />
        </div>
    )
}