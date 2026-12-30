const DEFAULT_SHEET_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxaajvEBoL4gKDkZFAmE2unOkYcSo24PXNpFoaugA_0-NlAMpy2oQdP2CldzGhI-A1G/exec';

export const SHEET_WEBHOOK_URL: string =
  import.meta.env.VITE_SHEET_WEBHOOK_URL || DEFAULT_SHEET_WEBHOOK_URL;

export interface SheetSubmitResult {
  status: 'success' | 'error';
  error?: string;
}

export async function submitToGoogleSheet(
  payload: Record<string, string>
): Promise<SheetSubmitResult> {
  try {
    await fetch(SHEET_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    return { status: 'success' };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach Google Sheet webhook.';
    return { status: 'error', error: message };
  }
}
