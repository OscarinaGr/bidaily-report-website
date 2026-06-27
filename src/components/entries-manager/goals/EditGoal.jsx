import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import GoalForm from "./GoalForm";
import { getGoalById, updateGoal } from "../../../services/goalsService";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { Loading } from "../../common/Loading";
import { ErrorMessage } from "../../common/ErrorMessage";
import { EmptyState } from "../../common/EmptyState";

export default function EditGoal() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: user,
    isLoading: userLoading,
    error: userError,
  } = useCurrentUser();

  const [goal, setGoal] = useState(null);
  const [loadingGoal, setLoadingGoal] = useState(true);
  const [goalError, setGoalError] = useState(null);

  useState(() => {
    async function loadGoal() {
      try {
        const data = await getGoalById(id);
        setGoal(data);
      } catch (err) {
        setGoalError(err);
      } finally {
        setLoadingGoal(false);
      }
    }

    loadGoal();
  }, [id]);

  async function handleSubmit(form) {
    if (!user?.id) return;

    await updateGoal(id, { name: form.name }, user.id);

    navigate("/entries-manager/goals", { replace: true });
  }

  if (userLoading || loadingGoal) return <Loading />;
  if (userError) return <ErrorMessage error={userError} />;
  if (goalError) return <ErrorMessage error={goalError} />;
    if (!user || !goal) return <EmptyState message="No data found" />;

  return (
    <div>
      <h1>Edit Goal</h1>

      <GoalForm
        initialValues={{
          name: goal.name,
        }}
        onSubmit={handleSubmit}
        submitLabel="Update"
      />
    </div>
  );
}