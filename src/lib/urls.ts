const SAFE_PROTOCOLS = new Set(["http:", "https:"]);

export function isSafeHttpUrl(value: string | null | undefined): value is string {
  if (!value) return false;
  try {
    const url = new URL(value.trim());
    return SAFE_PROTOCOLS.has(url.protocol);
  } catch {
    return false;
  }
}

export function looksLikeUrl(value: string): boolean {
  const trimmed = value.trim();
  return /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) || trimmed.includes("://");
}

export function sanitizeHttpUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return isSafeHttpUrl(trimmed) ? trimmed : null;
}

export function validateSubmittedHandle(value: string): {
  ok: true;
  value: string;
} | {
  ok: false;
  error: string;
} {
  const trimmed = value.trim();
  if (!trimmed) {
    return { ok: false, error: "Enter a handle or https:// URL." };
  }
  if (trimmed.length > 300) {
    return { ok: false, error: "Handle or URL is too long." };
  }
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) {
    return { ok: false, error: "Handle contains invalid characters." };
  }
  if (looksLikeUrl(trimmed) && !isSafeHttpUrl(trimmed)) {
    return {
      ok: false,
      error: "Only http:// and https:// URLs are allowed.",
    };
  }
  return { ok: true, value: trimmed };
}
