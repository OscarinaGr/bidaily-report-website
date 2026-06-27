import styles from "./Calendar.module.css"
import { useState } from "react";
import { MoveRight, MoveLeft } from "lucide-react";
import { motion } from "motion/react";
import { useLatestReports } from "../../hooks/useLatestReports";
import { getDateString } from "../../utils/dateUtils";
import ReportOverviewCard from "../dashboard/ReportOverviewCard";
import { groupReportsForOverview } from "../../utils/reportUtils";
import { Loading } from "../common/Loading";
import { ErrorMessage } from "../common/ErrorMessage";

export function Calendar() {
    const {
        data: reports = [],
        isLoading,
        error,
    } = useLatestReports(1000);

    const [currentDate, setCurrentDate] = useState(new Date());

    if (isLoading) return <Loading />;
    if (error) return <ErrorMessage error={error} />;

    // rest of component...

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [];

    // Previous month's days
    const prevMonthDays = new Date(year, month, 0).getDate();

    for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({
        date: new Date(year, month - 1, prevMonthDays - i),
        currentMonth: false,
    });
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
        date: new Date(year, month, day),
        currentMonth: true,
    });
    }

    // Next month's days
    while (cells.length % 7 !== 0) {
    const nextDay = cells.length - (firstDay + daysInMonth) + 1;

    cells.push({
        date: new Date(year, month + 1, nextDay),
        currentMonth: false,
    });
    }

    function changeMonth(offset) {
        setCurrentDate(
            prev => new Date(
            prev.getFullYear(),
            prev.getMonth() + offset,
            1
            )
        );
    }

    const reportsByDate = new Map();

    for (const report of reports) {
        const dateString = getDateString(new Date(report.created_at));

        if (!reportsByDate.has(dateString)) {
            reportsByDate.set(dateString, []);
        }

        reportsByDate.get(dateString).push(report);
    }

    const selectedDateString = getDateString(currentDate);

    const reportsForSelectedDate =
        reportsByDate.get(selectedDateString) ?? [];

    const overview =
        groupReportsForOverview(
            reportsForSelectedDate
        );

    return(
        <div className={styles.mainPage}>
            <h2>Calendar</h2>

            <div className={styles.prevAndNext}>
                <button onClick={() => changeMonth(-1)}><MoveLeft /></button>
                <p>{currentDate.toLocaleString("en-US", { month: "long" })}</p>
                <button onClick={() => changeMonth(1)}><MoveRight /></button>
            </div>
            
            <motion.div className={styles.wrapper}
                key={`${year}-${month}`}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                >
                
                <div className={styles.calendar}>
                {cells.map((cell, i) => {
                    const isSelected =
                    cell.date.toDateString() ===
                    currentDate.toDateString();

                    const dateString = getDateString(cell.date);

                    const reportsForDay =
                    reportsByDate.get(dateString) ?? [];

                    const uniqueUsers = [
                        ...new Map(
                            reportsForDay.map(report => [
                            report.profiles.id,
                            report.profiles,
                            ])
                        ).values()
                    ];

                    return (
                        <div
                            key={i}
                            className={`
                            ${styles.cell}
                            ${isSelected ? styles.selected : ""}
                            ${!cell.currentMonth ? styles.outsideMonth : ""}
                            `}
                            style={{
                                "--delay": `${i * 20}ms`
                            }}
                            onClick={() => setCurrentDate(cell.date)}
                        >
                            <div className={styles.ring}></div>

                            <div className={styles.cellHeader}>
                            {cell.date.getDate()}
                            </div>

                            <div className={styles.reportList}>
                                {uniqueUsers.map(user => (
                                    <div
                                    key={user.id}
                                    className={styles.report}
                                    >
                                    {user.username}
                                    </div>
                                ))}
                            </div>
                        </div>
                        );
                    })}
                </div>
            </motion.div>

            <section className={styles.detailsPanel}>
                <h3>
                    {currentDate.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    })}
                </h3>
                
                <div className={styles.reportsPanel}>
                    {overview.length === 0 ? (
                        <p>No reports for this day.</p>
                    ) : (
                        overview.map(user => (
                        <ReportOverviewCard
                            key={user.user.id}
                            user={user}
                        />
                        ))
                    )}
                </div>
            </section>
        </div>
    )
}