// index.js
import * as Methods from "./methods.js";

class Anicca {
  constructor(arg, format) {
    this.$d = this._parse(arg, format);
  }

  _parse(arg, fmt) {
    if (!arg) return new Date();
    if (arg instanceof Anicca) return arg.$d;
    if (arg instanceof Date) return new Date(arg);
    if (typeof arg === "string" && arg.includes("/"))
      return Methods.parseWithTimezone(arg);
    const d = new Date(arg);
    return isNaN(d.getTime()) ? new Date() : d;
  }

  _clone(date) {
    return new Anicca(date);
  }

  format(p) {
    return Methods.format(this.$d, p);
  }

  ago(compare) {
    if (compare) {
      const toDate = compare instanceof Anicca ? compare.$d : new Date(compare);
      return Methods.timeAgo(this.$d, toDate);
    }
    return Methods.timeAgo(new Date(), this.$d);
  }

  add(v, u) {
    return this._clone(Methods.add(this.$d, v, u));
  }
  subtract(v, u) {
    return this.add(v * -1, u);
  }
  startOf(u) {
    return this._clone(Methods.startOf(this.$d, u));
  }

  week() {
    return Methods.getWeek(this.$d);
  }
  isToday() {
    return (
      this.format("YYYY-MM-DD") === Methods.format(new Date(), "YYYY-MM-DD")
    );
  }
  isTomorrow() {
    const tomorrow = Methods.add(new Date(), 1, "day");
    return this.format("YYYY-MM-DD") === Methods.format(tomorrow, "YYYY-MM-DD");
  }
  isYesterday() {
    const yesterday = Methods.add(new Date(), -1, "day");
    return (
      this.format("YYYY-MM-DD") === Methods.format(yesterday, "YYYY-MM-DD")
    );
  }
  isWeekend() {
    const d = this.$d.getDay();
    return d === 0 || d === 6;
  }
  isBusinessDay() {
    return !this.isWeekend();
  }
  isBetween(s, e) {
    return Methods.isBetween(this.$d, s, e);
  }

  daysInMonth() {
    return new Date(this.$d.getFullYear(), this.$d.getMonth() + 1, 0).getDate();
  }
  quarter() {
    return Math.ceil((this.$d.getMonth() + 1) / 3);
  }
  fiscalYear(startMonth = 3) {
    const year = this.$d.getFullYear();
    return this.$d.getMonth() >= startMonth ? year : year - 1;
  }
  diffBusinessDays(target) {
    const tDate = target instanceof Anicca ? target.$d : new Date(target);
    return Methods.diffBusinessDays(this.$d, tDate);
  }

  static range(start, end) {
    return Methods.getRange(start, end).map((d) => new Anicca(d));
  }

  static duration(value, unit) {
    const map = {
      hour: 3600000,
      hours: 3600000,
      day: 86400000,
      days: 86400000,
      minute: 60000,
      minutes: 60000,
    };
    return value * (map[unit] || 1);
  }

  isValid() {
    return !isNaN(this.$d.getTime());
  }
  toDate() {
    return new Date(this.$d);
  }
  valueOf() {
    return this.$d.getTime();
  }
}

const anicca = (arg, fmt) => new Anicca(arg, fmt);
anicca.range = Anicca.range;
anicca.duration = Anicca.duration;

export default anicca;
