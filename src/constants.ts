declare const __APK_FILE_SIZE_BYTES__: number;

export const APK_FILENAME = "wallet-wise-v2.0.5.apk";
export const APK_DOWNLOAD_URL = `${import.meta.env.BASE_URL}download/${APK_FILENAME}`;
export const APK_VERSION = "2.0.5";
export const APK_FILE_SIZE_BYTES = __APK_FILE_SIZE_BYTES__;
export const APK_FILE_SIZE = `${(APK_FILE_SIZE_BYTES / 1_000_000).toFixed(2)} MB`;
