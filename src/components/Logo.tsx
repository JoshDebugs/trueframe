export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="40" height="40" rx="11" fill="#10b981" />
      {/* viewfinder frame corners */}
      <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
        <path d="M12 9.5H10A1.5 1.5 0 0 0 8.5 11v2" />
        <path d="M28 9.5h2A1.5 1.5 0 0 1 31.5 11v2" />
        <path d="M12 30.5h-2A1.5 1.5 0 0 1 8.5 29v-2" />
        <path d="M28 30.5h2a1.5 1.5 0 0 0 1.5-1.5v-2" />
      </g>
      {/* face + true-check */}
      <circle cx="20" cy="18.2" r="4.2" fill="#fff" />
      <path d="M14.4 27.4c.9-3 3-4.6 5.6-4.6s4.7 1.6 5.6 4.6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-bold tracking-tight text-ink ${className}`}>
      <LogoMark className="h-7 w-7" />
      <span className="text-lg">Trueframe</span>
    </span>
  );
}
