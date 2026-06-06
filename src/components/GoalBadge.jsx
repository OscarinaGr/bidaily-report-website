export default function GoalBadge({ goal }) {
  return (
    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
      {goal.name}
    </span>
  )
}