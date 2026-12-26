// Live opening status, computed in the clinic timezone (Asia/Dhaka) from the
// openingHours config in src/data/data.json.
// Clinic hours: Saturday-Thursday 10 AM-1 PM & 3-8 PM, Friday closed.
export function getOpeningStatus(now = new Date(), cfg) {
  const { timeZone, sessions, closedDay } = cfg;
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const day = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const fmt = (h) => `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? 'PM' : 'AM'}`;
  const [morning, evening] = sessions;
  if (day === closedDay) return { isOpen: false, text: `Closed Today · Opens Saturday ${fmt(morning[0])}` };
  if (minutes < morning[0] * 60) return { isOpen: false, text: `Closed · Opens ${fmt(morning[0])} today` };
  if (minutes < morning[1] * 60) return { isOpen: true, text: `Open Now · Lunch break ${fmt(morning[1])} - ${fmt(evening[0])}` };
  if (minutes < evening[0] * 60) return { isOpen: false, text: `Lunch Break · Opens ${fmt(evening[0])} today` };
  if (minutes < evening[1] * 60) return { isOpen: true, text: `Open Now · Closes ${fmt(evening[1])}` };
  if (day === 'Thursday') return { isOpen: false, text: `Closed · Opens Saturday ${fmt(morning[0])}` };
  return { isOpen: false, text: `Closed · Opens ${fmt(morning[0])} tomorrow` };
}
