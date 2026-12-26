export const rules = {
  name: { required: 'Please enter patient name', minLength: { value: 3, message: 'Name is too short' } },
  phone: {
    required: 'Please enter phone number',
    validate: (v) => /^(\+?880|0)1[3-9]\d{8}$/.test(String(v).replace(/[\s-]/g, '')) || 'Enter a valid Bangladeshi mobile number',
  },
  service: { required: 'Please select a service' },
  doctor: { required: 'Please select a doctor' },
  date: { required: 'Please select a date', validate: (v) => v >= todayISO() || 'Please choose today or a future date' },
  time: { required: 'Please select a time' },
};

// Friday = 5. The clinic is closed on Friday.
export const isClosedDay = (dateStr, closedWeekday = 5) =>
  dateStr ? new Date(`${dateStr}T12:00:00`).getDay() === closedWeekday : false;

export const todayISO = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

