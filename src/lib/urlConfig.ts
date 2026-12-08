import { defaultWeddingConfig, type WeddingConfig } from '@/config/wedding.config';

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? Array<DeepPartial<U>>
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function deepDiff(base: unknown, current: unknown): unknown {
  if (Array.isArray(base) && Array.isArray(current)) {
    const diffs = current.map((item, idx) => deepDiff(base[idx], item));
    const hasAny = diffs.some((d) => d !== undefined);
    return hasAny ? diffs : undefined;
  }
  if (isPlainObject(base) && isPlainObject(current)) {
    const out: Record<string, unknown> = {};
    let hasAny = false;
    for (const key of Object.keys(current)) {
      const diff = deepDiff(base[key], current[key]);
      if (diff !== undefined) {
        out[key] = diff;
        hasAny = true;
      }
    }
    return hasAny ? out : undefined;
  }
  return base === current ? undefined : current;
}

function deepMerge<T>(base: T, override: unknown): T {
  if (Array.isArray(base) && Array.isArray(override)) {
    return base.map((item, idx) =>
      override[idx] !== undefined ? deepMerge(item, override[idx]) : item
    ) as unknown as T;
  }
  if (isPlainObject(base) && isPlainObject(override)) {
    const result: Record<string, unknown> = { ...base };
    for (const key of Object.keys(override)) {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
      if (override[key] !== undefined && key in base) {
        result[key] = deepMerge(base[key], override[key]);
      }
    }
    return result as T;
  }
  if (override !== undefined && typeof override === typeof base) {
    return override as T;
  }
  return base;
}

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(base64Url: string): string {
  const padded = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Encodes only modified fields relative to `defaultWeddingConfig` into a compact base64url query payload.
 */
export function encodeConfigToQueryParam(config: WeddingConfig): string | null {
  const diff = deepDiff(defaultWeddingConfig, config) as DeepPartial<WeddingConfig> | undefined;
  if (!diff) return null;
  return utf8ToBase64Url(JSON.stringify(diff));
}

export function decodeConfigFromQueryParam(encoded: string): WeddingConfig {
  try {
    const json = base64UrlToUtf8(encoded);
    const parsed = JSON.parse(json) as unknown;
    return deepMerge(defaultWeddingConfig, parsed);
  } catch {
    return defaultWeddingConfig;
  }
}

export function buildShareableInviteUrl(config: WeddingConfig): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.searchParams.delete('customize');
  const encoded = encodeConfigToQueryParam(config);
  if (encoded) {
    url.searchParams.set('invite', encoded);
  } else {
    url.searchParams.delete('invite');
  }
  return url.toString();
}

export function hasConfigOverrides(config: WeddingConfig): boolean {
  return deepDiff(defaultWeddingConfig, config) !== undefined;
}
