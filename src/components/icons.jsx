// Inline SVG icons (no icon library). All use currentColor.

export function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.27.73-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.44-2.69 5.41-5.25 5.69.41.36.78 1.07.78 2.16v3.2c0 .31.21.68.79.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

// Square tile with "in" cut out (square corners, to match the site).
export function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path
        fillRule="evenodd"
        d="M1.5 1.5h21v21h-21z M5.2 9.4h3.1v9.4H5.2z M6.75 4.9a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z M10.3 9.4h3v1.3h.04c.42-.8 1.45-1.6 2.98-1.6 3.18 0 3.77 2.1 3.77 4.82v4.88h-3.1v-4.33c0-1.03-.02-2.36-1.44-2.36-1.44 0-1.66 1.12-1.66 2.28v4.41h-3.1z"
      />
    </svg>
  );
}

// Page with a folded corner and text lines.
export function ResumeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="miter" aria-hidden="true" focusable="false" {...props}>
      <path d="M5 1.8h9.5l4.7 4.7v15.7H5z" />
      <path d="M14.5 1.8v4.7h4.7" />
      <path d="M8 10.5h8M8 13.5h8M8 16.5h8M8 7.5h4" />
    </svg>
  );
}
