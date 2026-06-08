const PERIOD_DAYS = 2;
const FIRST_PERIOD = new Date("2026-06-01")

export function getPeriodKey(dateString) {
    const date = new Date(dateString);

    const diffDays = Math.floor(
        (date - FIRST_PERIOD) /
        (1000 * 60 * 60 * 24)
    );

    return Math.floor(diffDays / PERIOD_DAYS);
}

export function getPeriodLabel(periodKey) {
    const startDate = new Date(FIRST_PERIOD);

    startDate.setDate(
        startDate.getDate() +
        periodKey * PERIOD_DAYS
    );

    const endDate = new Date(startDate);

    endDate.setDate(
        endDate.getDate() +
        PERIOD_DAYS - 1
    );

    return `${startDate.getDate()}-${endDate.getDate()} ${
        startDate.toLocaleString('en-US', { month: 'short' })
    } ${startDate.getFullYear()} Period`;
}

export function prettifyDate(dateString) {
    return new Date(dateString).toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric"
    })
}