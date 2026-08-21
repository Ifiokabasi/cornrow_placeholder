export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 55 55"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="27.5" cy="27.5" r="26" stroke="#E8A317" strokeWidth="2" />
      <path
        d="M27.5 8C16.73 8 8 16.73 8 27.5"
        stroke="#E8A317"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M27.5 14C20.04 14 14 20.04 14 27.5"
        stroke="#E8A317"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="27.5" cy="27.5" r="6" fill="#E8A317" />
    </svg>
  );
}
