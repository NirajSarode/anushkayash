export interface BlessingRecord {
  id: string;
  name: string;
  relation: string;
  message: string;
  date: string;
  timestamp?: string;
  side: 'bride' | 'groom' | 'mutual';
  likes?: number;
}

export type Blessing = BlessingRecord;

export const STORAGE_KEY = 'anushkayash_blessings';
export const LIKES_KEY = 'anushkayash_liked_blessings';

export const sideColors = {
  bride: '#8E0E16',
  groom: '#9A6C20',
  mutual: '#D4AF37',
} as const;

export const sideLabels = {
  bride: "Bride's Side",
  groom: "Groom's Side",
  mutual: 'Both / Friends',
} as const;

export const DEFAULT_BLESSINGS: BlessingRecord[] = [];

const DEMO_IDS = new Set([
  '1',
  '2',
  '3',
  'bless-vadhu-1',
  'bless-var-1',
  'bless-mutual-1',
]);
const DEMO_NAMES = new Set([
  'G K & Rajni Verma',
  'Jugalkishor & Meena Biyani',
  'Rohan, Simran & Friends',
  'K. L. Verma & Shakuntala Devi',
  'Madan Lal Biyani & Kachri Bai Biyani',
  'Ayush, Aditi, Kabir & Tanya',
]);

export function isDemoBlessing(b: { id?: string; name?: string }): boolean {
  if (!b) return false;
  if (b.id && DEMO_IDS.has(String(b.id))) return true;
  if (b.name && DEMO_NAMES.has(String(b.name))) return true;
  return false;
}

const BLESSINGS_CUTOFF_MS = Date.parse('2026-12-01T18:00:00Z');

export function isAllowedBlessing(b: {
  id?: string;
  name?: string;
  relation?: string;
  message?: string;
  timestamp?: string;
}): boolean {
  if (!b || isDemoBlessing(b)) return false;
  const text = `${b.name || ''} ${b.relation || ''} ${b.message || ''}`;
  if (/no\s*kalesh/i.test(text)) return true;

  if (b.timestamp) {
    const ts = Date.parse(b.timestamp);
    if (!Number.isNaN(ts) && ts >= BLESSINGS_CUTOFF_MS) return true;
  }

  if (b.id && /^\d{13,}$/.test(String(b.id))) {
    const idMs = Number(b.id);
    if (!Number.isNaN(idMs) && idMs >= BLESSINGS_CUTOFF_MS) return true;
  }

  return false;
}

/**
 * Google Sheet API Endpoint Configuration.
 * Connected Google Apps Script Web App for Anushka & Yash wedding wishes.
 */
export const GOOGLE_SHEET_API_URL =
  import.meta.env.VITE_GOOGLE_SHEET_API_URL ||
  'https://script.google.com/macros/s/AKfycbyDOQrgkZZKQxLxvyEI00I7n2kXP1oAqoeJ1jSdqRCHVb0dIotb89B7pOrsq3d-K32g/exec';

export function getSheetApiUrl(): string {
  return GOOGLE_SHEET_API_URL.trim();
}

function formatBlessingDate(rawDate?: unknown): string {
  if (!rawDate) return 'Recently';
  const str = String(rawDate).trim();
  if (!str) return 'Recently';
  if (/^[A-Za-z]{3}\s+\d{1,2},\s+\d{4}/.test(str)) return str;
  const parsed = new Date(str);
  if (!isNaN(parsed.getTime())) {
    return parsed.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
  return str;
}

/**
 * Fetch blessings from the Google Sheet (via Apps Script, SheetDB, or Sheet.best).
 */
export async function fetchBlessingsFromSheet(): Promise<BlessingRecord[] | null> {
  const url = getSheetApiUrl();
  if (!url) return null;

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();

    if (Array.isArray(data)) {
      return data.map((item: Record<string, unknown>, idx: number) => {
        const rawTs = item.timestamp || item.Timestamp;
        return {
          id: String(item.id || item.ID || `sheet-${idx}-${Date.now()}`),
          name: String(item.name || item.Name || 'Well Wisher'),
          relation: String(item.relation || item.Relation || 'Family & Friends'),
          message: String(item.message || item.Message || ''),
          date: formatBlessingDate(item.date || item.Date || rawTs),
          timestamp: rawTs ? String(rawTs) : undefined,
          side: (item.side === 'bride' || item.side === 'groom' ? item.side : 'mutual') as 'bride' | 'groom' | 'mutual',
          likes: typeof item.likes === 'number' ? item.likes : 1,
        };
      });
    }
  } catch (err) {
    console.warn('Could not fetch blessings from Google Sheet. Falling back to local cache.', err);
  }
  return null;
}

/**
 * Send a blessing to Google Sheet.
 * Works seamlessly with Google Apps Script Web App, SheetDB, or Sheet.best.
 */
export async function postBlessingToSheet(blessing: BlessingRecord): Promise<boolean> {
  const url = getSheetApiUrl();
  if (!url) return false;

  try {
    const payload = {
      timestamp: new Date().toISOString(),
      date: blessing.date,
      name: blessing.name,
      relation: blessing.relation,
      side: blessing.side,
      message: blessing.message,
      likes: blessing.likes || 1,
    };

    // If using Google Apps Script Web App (script.google.com), text/plain or URLSearchParams avoids preflight/redirect issues
    if (url.includes('script.google.com')) {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });
      return true;
    }

    // SheetDB or Sheet.best or custom API
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: [payload] }),
    });

    return res.ok;
  } catch (err) {
    console.warn('Error sending blessing to Google Sheet:', err);
    return false;
  }
}
