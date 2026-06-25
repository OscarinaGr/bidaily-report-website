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

export function timeAgo(dateString) {
    const rtf = new Intl.RelativeTimeFormat('en', {
        numeric: 'auto',
    });

    const diff = new Date(dateString) - new Date();
    
    const diffSecond = Math.round(diff / 1000);
    
    if (Math.abs(diffSecond) < 60) return rtf.format(diffSecond, 'second');

    const diffMinute = Math.round(diffSecond / 60);
    if (Math.abs(diffMinute) < 60) return rtf.format(diffMinute, 'minute');

    const diffHour = Math.round(diffMinute / 60);
    if(Math.abs(diffHour) < 24) return rtf.format(diffHour, 'hour');

    const diffDay = Math.round(diffHour / 24);
    return rtf.format(diffDay, 'day');
}


export function getDateString(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}