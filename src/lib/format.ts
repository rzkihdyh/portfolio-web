const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** "10 Sep 2026" */
export const formatDate = (iso: string) => (iso ? fmt.format(new Date(iso)) : '');
