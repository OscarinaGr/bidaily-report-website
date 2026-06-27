import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { createGoal } from "../../../services/goalsService";
import { Loading } from "../../common/Loading";
import { ErrorMessage } from "../../common/ErrorMessage";
import GoalForm from "./GoalForm";

export default function AddGoal() {
  const navigate = useNavigate();

  const {
    data: user,
    isLoading,
    error,
  } = useCurrentUser();

  if (isLoading) return <Loading />;
  if (error) return <ErrorMessage />;
  if (!user) return <p>No user</p>;

  async function handleSubmit(form) {
    await createGoal(
      { name: form.name },
      user.id
    );

    navigate("/entries-manager/goals", { replace: true });
  }

  return (
    <div>
      <h1>Add Goal</h1>

      <GoalForm
        initialValues={{ name: "" }}
        onSubmit={handleSubmit}
        submitLabel="Save"
      />
    </div>
  );
}