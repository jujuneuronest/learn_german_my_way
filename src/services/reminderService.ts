// ---------- Schedule (hour, minute, message) ----------
const SCHEDULE = [
  { hour: 9,  minute: 0,  message: '☀️ Time to practise your German! 🇩🇪' },
  { hour: 15, minute: 0,  message: '🌧️ A day without German is a day without sunshine.' },
  { hour: 20, minute: 0,  message: '🤨 Dein Deutsch wird langsam eingerostet…' },
  { hour: 22, minute: 0,  message: '😤 Seriously? You haven\'t studied at all today.' },
  { hour: 23, minute: 0,  message: '🌙 Letzte Chance! Even the umlauts are judging you.' },
];

const shownToday = new Set<number>();   // indices of already‑shown schedule entries

// ── Safety wrapper for Notification API ──────────────────
function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

async function requestNotificationPermission(): Promise<boolean> {
  if (!isNotificationSupported()) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;
  try {
    const result = await Notification.requestPermission();
    return result === 'granted';
  } catch {
    return false;
  }
}

// ── Main check ───────────────────────────────────────────
export function checkReminder(lastActiveISO?: string) {
  if (!lastActiveISO) return;

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // User active today?
  if (new Date(lastActiveISO) >= todayStart) {
    // They did something today – clear any already‑shown flags so tomorrow resets fresh
    if (shownToday.size > 0) shownToday.clear();
    return;
  }

  // User hasn't studied today – find the most recent schedule entry that has passed
  let bestIdx = -1;
  for (let i = 0; i < SCHEDULE.length; i++) {
    const trigger = new Date(now.getFullYear(), now.getMonth(), now.getDate(), SCHEDULE[i].hour, SCHEDULE[i].minute, 0);
    if (now >= trigger) {
      bestIdx = i;
    } else {
      break;
    }
  }

  if (bestIdx >= 0 && !shownToday.has(bestIdx)) {
    shownToday.add(bestIdx);
    const msg = SCHEDULE[bestIdx].message;

    if (isNotificationSupported() && Notification.permission === 'granted') {
      try {
        new Notification('Die Der Das Reminder', { body: msg, icon: '/favicon.svg' });
      } catch { /* ignore */ }
    } else {
      console.log('[Reminder]', msg);
    }
  }
}

// Reset the shown set at midnight
setInterval(() => {
  const now = new Date();
  if (now.getHours() === 0 && now.getMinutes() === 0) {
    shownToday.clear();
  }
}, 60_000);

// ── Request permission (call once on app start) ──────────
export async function setupReminders() {
  await requestNotificationPermission();
}