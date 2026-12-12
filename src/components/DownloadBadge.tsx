import "./download-badge.css";

export function DownloadBadge() {
  return (
    <svg
      className="apk-glyph"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="apk-orbit"
        cx="14"
        cy="14"
        r="11.4"
        stroke="currentColor"
        strokeOpacity=".5"
        strokeWidth="1.15"
        strokeDasharray="2.2 3.8"
        strokeLinecap="round"
      />
      <circle
        className="apk-ring"
        cx="14"
        cy="14"
        r="11.4"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle
        className="apk-ring apk-ring-late"
        cx="14"
        cy="14"
        r="11.4"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle
        className="apk-drop"
        cx="8.4"
        cy="9"
        r="1.05"
        fill="currentColor"
      />
      <circle
        className="apk-drop apk-drop-late"
        cx="19.6"
        cy="10"
        r=".85"
        fill="currentColor"
      />
      <g className="apk-arrow">
        <path
          d="M14 6.3V16"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M9.9 12.1 14 16.2 18.1 12.1"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path
        className="apk-tray"
        d="M8 20.4h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="3 3.4"
      />
      <path
        className="apk-spark"
        d="M23 4.6v3.2M21.4 6.2h3.2"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}
