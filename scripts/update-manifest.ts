import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";

export interface UpdateManifest {
  version: string;
  versionCode: number;
  apkUrl: string;
  sizeBytes?: number;
  notes: string[];
  mandatory: boolean;
  publishedAt: string;
}

const APK_NAME = /^wallet-wise-v(\d+)\.(\d+)\.(\d+)\.apk$/i;

// Aturan yang sama dengan Cordova: major * 10000 + minor * 100 + patch.
export function versionCodeFor(version: string): number {
  const [major = 0, minor = 0, patch = 0] = version
    .split(".")
    .map((part) => Number.parseInt(part, 10) || 0);
  return major * 10000 + minor * 100 + patch;
}

function versionFromFilename(filename: string): string | null {
  const match = APK_NAME.exec(filename);
  if (!match) return null;
  return `${Number(match[1])}.${Number(match[2])}.${Number(match[3])}`;
}

function newestApk(downloadDir: string): string {
  const names = readdirSync(downloadDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && versionFromFilename(entry.name))
    .map((entry) => entry.name)
    .sort(
      (a, b) =>
        versionCodeFor(versionFromFilename(b) ?? "0") -
        versionCodeFor(versionFromFilename(a) ?? "0"),
    );

  if (!names[0]) {
    throw new Error(
      `Tidak ada APK bernama wallet-wise-v<versi>.apk di ${downloadDir}.`,
    );
  }

  return names[0];
}

/**
 * Menyusun `latest.json` yang dipakai aplikasi Android.
 *
 * `public/updates/latest.json` cukup berisi `notes` (dan opsional `apkUrl`,
 * `version`, `versionCode`, `mandatory`, `publishedAt`). Kalau `apkUrl`
 * dikosongkan, APK dengan versi tertinggi di `public/download` dipakai, lalu
 * versi, versionCode, ukuran byte, dan tanggal rilis dihitung dari file itu.
 */
export function readUpdateManifest(rootDir: string): UpdateManifest {
  const publicDir = join(rootDir, "public");
  const manifestPath = join(publicDir, "updates", "latest.json");
  const downloadDir = join(publicDir, "download");
  const raw = JSON.parse(readFileSync(manifestPath, "utf8")) as Record<
    string,
    unknown
  >;

  const configuredUrl = typeof raw.apkUrl === "string" ? raw.apkUrl.trim() : "";
  let apkUrl: string;
  let localApkPath: string | null = null;

  if (!configuredUrl) {
    const filename = newestApk(downloadDir);
    localApkPath = join(downloadDir, filename);
    apkUrl = `../download/${filename}`;
  } else if (/^https?:\/\//i.test(configuredUrl)) {
    apkUrl = configuredUrl;
  } else {
    const candidates = [
      resolve(dirname(manifestPath), configuredUrl),
      resolve(publicDir, configuredUrl.replace(/^\/+/, "")),
    ];
    localApkPath = candidates.find((candidate) => existsSync(candidate)) ?? null;

    if (!localApkPath) {
      throw new Error(
        `APK tidak ditemukan untuk apkUrl "${configuredUrl}". Diperiksa: ${candidates.join(", ")}`,
      );
    }

    apkUrl = configuredUrl;
  }

  const apkFilename = basename(localApkPath ?? new URL(apkUrl, "https://x/").pathname);
  const derivedVersion = versionFromFilename(apkFilename);
  const configuredVersion =
    typeof raw.version === "string" ? raw.version.trim() : "";

  if (configuredVersion && derivedVersion && configuredVersion !== derivedVersion) {
    throw new Error(
      `version di latest.json (${configuredVersion}) tidak cocok dengan nama APK (${derivedVersion}).`,
    );
  }

  const version = configuredVersion || derivedVersion;
  if (!version) {
    throw new Error(
      `Nama APK "${apkFilename}" tidak memuat versi. Pakai wallet-wise-v<versi>.apk atau isi "version" di latest.json.`,
    );
  }

  const configuredCode = Number(raw.versionCode);
  const versionCode =
    Number.isInteger(configuredCode) && configuredCode > 0
      ? configuredCode
      : versionCodeFor(version);

  const stats = localApkPath ? statSync(localApkPath) : null;
  const configuredSize = Number(raw.sizeBytes);
  const sizeBytes =
    stats?.size ??
    (Number.isFinite(configuredSize) && configuredSize > 0
      ? configuredSize
      : undefined);

  const configuredDate =
    typeof raw.publishedAt === "string" ? raw.publishedAt.trim() : "";
  const publishedAt =
    configuredDate ||
    new Date(stats?.mtimeMs ?? Date.now()).toISOString().slice(0, 10);

  const notes = Array.isArray(raw.notes)
    ? raw.notes
        .filter((note): note is string => typeof note === "string")
        .map((note) => note.trim())
        .filter(Boolean)
    : [];

  return {
    version,
    versionCode,
    apkUrl,
    ...(sizeBytes === undefined ? {} : { sizeBytes }),
    notes,
    mandatory: raw.mandatory === true,
    publishedAt,
  };
}
