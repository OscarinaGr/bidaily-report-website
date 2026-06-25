export function groupReportsForOverview(reports) {
        const users = new Map();

        for (const report of reports) {
            const userId = report.profiles.id;
            const goalId = report.goal_id;

            if (!users.has(userId)) {
            users.set(userId, {
                user: report.profiles,
                goals: [],
            });
            }

            const user = users.get(userId);

            let goal = user.goals.find(
            g => g.goalId === goalId
            );

            if (!goal) {
            goal = {
                goalId,
                goal: report.goals,
                reports: [],
            };

            user.goals.push(goal);
            }

            goal.reports.push(report);
        }

        return [...users.values()];
    }