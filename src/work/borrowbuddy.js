// BorrowBuddy case study content. Numbers and code come from the real repo
// (server/scripts/smoke.js run: 134 passed, 0 failed).

export const repo = 'https://github.com/Vinothini-12/Borrow-buddy';

export const meta = [
  { label: 'Role', value: 'Solo · design, frontend, backend, DB' },
  { label: 'Stack', value: 'PostgreSQL · Express · React · Node' },
  { label: 'Runs on', value: 'Docker Compose (Postgres, API, nginx)' },
  { label: 'Tests', value: '134 API checks passing' },
];

export const shots = [
  { src: '/work/borrowbuddy/home.jpg', alt: 'BorrowBuddy home page with search and item grid', caption: 'Browse & search, with category and distance filters' },
  { src: '/work/borrowbuddy/owner.jpg', alt: 'Owner view with an approved and a pending request', caption: 'Owners approve, reject, hand over and mark returned' },
  { src: '/work/borrowbuddy/requests.jpg', alt: 'Borrower request list with status badges', caption: 'Borrowers track every request by status' },
  { src: '/work/borrowbuddy/item.jpg', alt: 'Item detail page with date range request form', caption: 'Request an item for a date range' },
  { src: '/work/borrowbuddy/mobile.jpg', alt: 'BorrowBuddy on a phone', caption: 'Fully responsive', tall: true },
];

export const testSections = [
  { name: 'Auth', count: 10 },
  { name: 'Items', count: 38 },
  { name: 'Borrowing journey', count: 24 },
  { name: 'Overlap protection', count: 9 },
  { name: 'Concurrent approvals', count: 3 },
  { name: 'Rejection flow', count: 6 },
  { name: 'Validation', count: 9 },
  { name: '“Need it” board', count: 23 },
  { name: 'Overdue / not returned', count: 12 },
];

// Real lines from the test run.
export const testLines = [
  { t: 'h', s: 'Requests: overlap protection' },
  { t: 'ok', s: 'overlapping request (shares end day) -> 409 DATES_UNAVAILABLE' },
  { t: 'ok', s: 'request enclosing approved range -> 409' },
  { t: 'ok', s: 'adjacent non-overlapping request -> 201' },
  { t: 'ok', s: 'overlap with a borrowed request -> 409' },
  { t: 'ok', s: 'cannot return twice -> 409' },
  { t: 'h', s: 'Requests: approval-time overlap and concurrency' },
  { t: 'ok', s: 'two overlapping pending requests are allowed' },
  { t: 'ok', s: 'concurrent approvals: exactly one 200 and one 409', hl: true },
  { t: 'ok', s: 'owner can still reject the conflicting one' },
];

export const transactionCode = `// POST /api/requests — runs inside one transaction
const id = await withTransaction(async (client) => {
  // Lock the item row so concurrent requests/approvals are serialized.
  const { rows } = await client.query(
    'SELECT id, owner_id, availability_status FROM items WHERE id = $1 FOR UPDATE',
    [itemId],
  );
  // ...ownership, overdue and availability checks...

  if (await hasOverlap(client, { itemId, start, end })) {
    throw conflict('The item is already booked for some of those dates', 'DATES_UNAVAILABLE');
  }
  const inserted = await client.query(
    \`INSERT INTO borrow_requests (item_id, borrower_id, start_date, end_date)
     VALUES ($1, $2, $3, $4) RETURNING id\`,
    [itemId, req.user.id, start, end],
  );
  return inserted.rows[0].id;
});`;

export const overlapCode = `// True if another approved/borrowed request on this item
// overlaps [start, end] (inclusive).
async function hasOverlap(client, { itemId, start, end, excludeId = null }) {
  const { rowCount } = await client.query(
    \`SELECT 1 FROM borrow_requests
     WHERE item_id = $1 AND status = ANY($2)
       AND start_date <= $4 AND end_date >= $3
       AND ($5::int IS NULL OR id <> $5)
     LIMIT 1\`,
    [itemId, BLOCKING_STATUSES, start, end, excludeId],
  );
  return rowCount > 0;
}`;

export const decisions = [
  {
    title: 'Security by default',
    points: [
      'bcrypt-hashed passwords; the hash never leaves the API',
      'Every input parsed with zod before it reaches SQL',
      'Uploads checked by magic bytes, not just file type',
      'Only the owner can move a request between states',
    ],
  },
  {
    title: '“Near me” without PostGIS',
    points: [
      'Haversine distance in plain SQL, nearest first',
      'Locations rounded to ~1 km so nobody’s address leaks',
    ],
  },
  {
    title: 'Overdue is computed, not stored',
    points: [
      '“Overdue” = borrowed and past end date — no cron job to drift',
      'Borrowers with an overdue item can’t book anything else',
    ],
  },
  {
    title: 'Hard to break by accident',
    points: [
      'Migration and reset scripts refuse any DB not named borrowbuddy',
      'One error shape everywhere: { error: { code, message } }',
    ],
  },
];

export const next = [
  'Add a Postgres exclusion constraint on a date range, so the database itself rejects overlaps',
  'Auto-reject other pending requests when one overlapping request is approved',
  'Availability calendar on the item page',
  'Email or push notifications for new requests and due dates',
];
