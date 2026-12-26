export const MAX_LENGTH = 60;

type Result = { ok: true; value: string } | { ok: false; error: string };

export function toSlug(input: string): Result {
  const text = input.trim();
  if (!text) return { ok: false, error: 'Enter a title.' };
  if (text.length > MAX_LENGTH) return { ok: false, error: `Use ${MAX_LENGTH} characters or fewer.` };
  const value = text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (!value) return { ok: false, error: 'Include at least one letter (a to z) or number.' };
  return { ok: true, value };
}
