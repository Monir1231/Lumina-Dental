// All routes (mobile menu + footer). FAQ stays out of the desktop navbar,
// following the previous clinic project pattern.
export const NAV_LINKS = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Doctors', '/doctors'], ['Gallery', '/gallery'], ['Reviews', '/reviews'], ['Results', '/results'],
  ['Blog', '/blog'], ['FAQ', '/faq'], ['Contact', '/contact'],
];
// Desktop navbar: Blog included; Reviews/Results/FAQ stay in footer + mobile
// menu so the header never overflows at large widths.
export const DESKTOP_NAV_LINKS = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Doctors', '/doctors'], ['Gallery', '/gallery'], ['Blog', '/blog'], ['Contact', '/contact'],
];
// Clinic hours: Saturday-Thursday 10 AM-1 PM & 3-8 PM (lunch break 1-3 PM, Friday closed).
export const TIME_SLOTS = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM'];
