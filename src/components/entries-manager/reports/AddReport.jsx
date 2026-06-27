import { useNavigate } from "react-router-dom";
import { createEntry } from "../../../services/entriesService";
import ReportForm from "./ReportForm";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { useGoals } from "../../../hooks/useGoals";
import { Loading } from "../../common/Loading";
import { ErrorMessage } from "../../common/ErrorMessage";

export default function AddReport() {
  const navigate = useNavigate();

  const {
    data: user,
    isLoading: userLoading,
    error: userError,
  } = useCurrentUser();

  const {
    data: goals = [],
    isLoading: goalsLoading,
    error: goalsError,
  } = useGoals();

  if (userLoading || goalsLoading) return <Loading />;
  if (userError) return <ErrorMessage error={userError} />;
  if (goalsError) return <ErrorMessage error={goalsError} />;

  if (!user) return <p>No user</p>;

  async function handleSubmit(form) {
    await createEntry(
      {
        content: form.content,
        duration_minutes: form.durationMinutes,
        goal_id: form.goalId,
      },
      user.id
    );

    navigate("/entries-manager/reports", { replace: true });
  }

  return (
    <div>
      <h1>Add Report</h1>

      <ReportForm
        initialValues={{
          content: "",
          durationMinutes: 0,
          goalId: "",
        }}
        goals={goals}
        onSubmit={handleSubmit}
        submitLabel="Save"
      />
    </div>
  );
}