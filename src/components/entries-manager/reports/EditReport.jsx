import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ReportForm from "./ReportForm";
import { getEntryById, updateEntry } from "../../../services/entriesService";
import { useGoals } from "../../../hooks/useGoals";
import { useCurrentUser } from "../../../hooks/useCurrentUser";

export default function EditReport() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: user,
    isLoading: userLoading,
    error: userError,
  } = useCurrentUser();

  const {
    data: goals,
    isLoading: goalsLoading,
    error: goalsError,
  } = useGoals();

  const [entry, setEntry] = useState(null);
  const [loadingEntry, setLoadingEntry] = useState(true);
  const [entryError, setEntryError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadEntry() {
      try {
        setLoadingEntry(true);
        const data = await getEntryById(id, user.id);

        if (!ignore) setEntry(data);
      } catch (err) {
        if (!ignore) setEntryError(err);
      } finally {
        if (!ignore) setLoadingEntry(false);
      }
    }

    loadEntry();

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSubmit(form) {
    if (!user) return;

    await updateEntry(
      id,
      {
        content: form.content,
        duration_minutes: form.durationMinutes,
        goal_id: form.goalId,
      },
      user.id
    );

    navigate("/entries-manager/reports", { replace: true });
  }

  if (userLoading || goalsLoading || loadingEntry) return <p>Loading...</p>;
  if (userError) return <p>User error</p>;
  if (goalsError) return <p>Goals error</p>;
  if (entryError) return <p>Entry error</p>;

  if (!entry) return <p>Not found</p>;

  return (
    <div>
      <h1>Edit Report</h1>

      <ReportForm
        initialValues={{
          content: entry.content,
          durationMinutes: entry.duration_minutes,
          goalId: entry.goal_id,
        }}
        goals={goals}
        onSubmit={handleSubmit}
        submitLabel="Update"
      />
    </div>
  );
}