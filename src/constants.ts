declare const __APK_FILENAME__: string;
declare const __APK_VERSION__: string;
declare const __APK_FILE_SIZE_BYTES__: number;

export const APK_FILENAME = __APK_FILENAME__;
export const APK_DOWNLOAD_URL = `${import.meta.env.BASE_URL}download/${APK_FILENAME}`;
export const APK_VERSION = __APK_VERSION__;
export const APK_FILE_SIZE_BYTES = __APK_FILE_SIZE_BYTES__;
export const APK_FILE_SIZE = `${(APK_FILE_SIZE_BYTES / 1_000_000).toFixed(2)} MB`;
