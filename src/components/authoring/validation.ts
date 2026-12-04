import { existsSync, realpathSync } from 'node:fs';
import { resolve, sep } from 'node:path';
export function required(value: unknown, name: string): asserts value is string {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${name} must be nonempty text.`);
}
export function choice<T extends string>(value: unknown, allowed: readonly T[], name: string): asserts value is T {
  if (!allowed.includes(value as T)) throw new Error(`Invalid ${name}: ${String(value)}`);
}
export function localAsset(value: unknown) {
  required(value, 'Local asset');
  if (!/^\/media\/[a-zA-Z0-9/_-]+\.[a-zA-Z0-9]+$/.test(value) || value.includes('..')) throw new Error('Media must be an explicit local /media/ path.');
  const root = realpathSync(resolve('public/media'));
  const file = resolve('public', value.slice(1));
  if (!existsSync(file) || !realpathSync(file).startsWith(root + sep)) throw new Error('Media file missing or outside public/media.');
  return value;
}
export function destination(value: unknown) {
  required(value, 'Link destination');
  if (!value.startsWith('/') && !/^https:\/\//.test(value)) throw new Error('Links require a local absolute path or HTTPS URL.');
  if (value.startsWith('//') || value.includes('\\')) throw new Error('Invalid link destination.');
  return value;
}
export function isoDate(value: unknown) {
  required(value,'Date');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value))||new Date(value).toISOString().slice(0,10)!==value)throw new Error('Date must be a valid ISO YYYY-MM-DD calendar date.');
  return value;
}
