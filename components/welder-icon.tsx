export function WelderIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Welding mask */}
      <path d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" />
      <path d="M4 8V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2" />
      {/* Visor */}
      <rect x="6" y="10" width="12" height="4" rx="1" />
      {/* Sparks */}
      <path d="M2 14l-1 2" />
      <path d="M1 11l-0.5 1" />
      <path d="M22 14l1 2" />
      <path d="M23 11l0.5 1" />
    </svg>
  )
}
