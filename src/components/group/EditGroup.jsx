import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { GroupForm } from "../../components/group/GroupForm";
import { useGroup } from "../../hooks/useGroup";
import { updateGroup } from "../../services/groupsService";
import errorStringing from "../../utils/errorUtils";

export function EditGroup() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: group,
    isLoading,
    error,
  } = useGroup(id);

  const mutation = useMutation({
    mutationFn: (form) => updateGroup(id, form),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["group", id],
      });

      queryClient.invalidateQueries({
        queryKey: ["groupByUser"],
      });

      navigate("/group");
    },
  });

  async function handleSubmit(form) {
    mutation.mutate(form);
  }

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{errorStringing(error)}</p>;
  if (!group) return <p>Group not found.</p>;

  return (
    <div>
      <h1>Edit Group</h1>

      <GroupForm
        initialValues={{
          name: group.name,
          description: group.description,
          visibility: group.visibility,
        }}
        onSubmit={handleSubmit}
        submitLabel={
          mutation.isPending
            ? "Saving..."
            : "Save Changes"
        }
      />
    </div>
  );
}