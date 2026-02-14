// methods.js

// 1. Timezone Parsing
export const parseWithTimezone = (tzName) => {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: tzName,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const p = formatter.formatToParts(new Date()).reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
    return new Date(
      `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`,
    );
  } catch (e) {
    return new Date();
  }
};

// 2. Formatting
export const format = (date, pattern = "YYYY-MM-DD") => {
  const d = new Date(date);
  const msF = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const dsF = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const map = {
    YYYY: d.getFullYear(),
    YY: String(d.getFullYear()).slice(-2),
    MMMM: msF[d.getMonth()],
    MMM: msF[d.getMonth()].slice(0, 3),
    MM: String(d.getMonth() + 1).padStart(2, "0"),
    M: d.getMonth() + 1,
    DD: String(d.getDate()).padStart(2, "0"),
    D: d.getDate(),
    dddd: dsF[d.getDay()],
    ddd: dsF[d.getDay()].slice(0, 3),
    HH: String(d.getHours()).padStart(2, "0"),
    mm: String(d.getMinutes()).padStart(2, "0"),
    ss: String(d.getSeconds()).padStart(2, "0"),
    A: d.getHours() >= 12 ? "PM" : "AM",
  };
  return pattern.replace(
    /YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|HH|mm|ss|A/g,
    (m) => map[m],
  );
};

// 3. Manipulation
export const add = (date, value, unit) => {
  const d = new Date(date);
  const u = unit.toLowerCase();
  if (u.startsWith("year")) d.setFullYear(d.getFullYear() + value);
  else if (u.startsWith("month")) d.setMonth(d.getMonth() + value);
  else if (u.startsWith("day")) d.setDate(d.getDate() + value);
  else if (u.startsWith("hour")) d.setHours(d.getHours() + value);
  else if (u.startsWith("minute")) d.setMinutes(d.getMinutes() + value);
  else if (u.startsWith("second")) d.setSeconds(d.getSeconds() + value);
  return d;
};

export const startOf = (date, unit) => {
  const d = new Date(date);
  const u = unit.toLowerCase();
  if (u === "year") d.setMonth(0, 1);
  if (u === "month" || u === "year") d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
};

// 4. Relative Time
export const timeAgo = (target, base) => {
  const diff = Math.floor((new Date(target) - new Date(base)) / 1000);
  const abs = Math.abs(diff);
  if (abs < 30) return "just now";
  const intervals = [
    { l: "year", s: 31536000 },
    { l: "month", s: 2592000 },
    { l: "week", s: 604800 },
    { l: "day", s: 86400 },
    { l: "hour", s: 3600 },
    { l: "minute", s: 60 },
  ];
  for (let { l, s } of intervals) {
    const count = Math.floor(abs / s);
    if (count >= 1)
      return `${count} ${l}${count > 1 ? "s" : ""} ${diff >= 0 ? "ago" : "from now"}`;
  }
  return "just now";
};

// 5. Business & Range Logic
export const getWeek = (date) => {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
};

export const getRange = (start, end) => {
  const dates = [];
  let curr = new Date(start);
  const finish = new Date(end);
  curr.setHours(0, 0, 0, 0);
  finish.setHours(0, 0, 0, 0);
  while (curr <= finish) {
    dates.push(new Date(curr));
    curr.setDate(curr.getDate() + 1);
  }
  return dates;
};

export const diffBusinessDays = (start, end) => {
  let count = 0;
  let curr = new Date(start);
  const target = new Date(end);
  curr.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  const step = curr < target ? 1 : -1;
  while (curr.getTime() !== target.getTime()) {
    const day = curr.getDay();
    if (day !== 0 && day !== 6) count++;
    curr.setDate(curr.getDate() + step);
  }
  return count;
};

export const isBetween = (date, start, end) => {
  const d = new Date(date);
  return d >= new Date(start) && d <= new Date(end);
};
