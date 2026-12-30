export {
  submitToGoogleSheet,
  SHEET_WEBHOOK_URL,
  type SheetSubmitResult,
} from '@/src/utils/submitToSheet';

export async function getIPAddress(): Promise<string> {
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 2000);
    const res = await fetch('https://api.ipify.org?format=json', {
      signal: controller.signal,
    });
    window.clearTimeout(timeoutId);
    const data = (await res.json()) as { ip?: string };
    return data.ip || 'Unknown';
  } catch {
    return 'Unknown';
  }
}
