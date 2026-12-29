export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={className}
      aria-hidden
      role="img"
    >
      <title>Pink Carrot</title>
      {/* Soft blush-white brand tile */}
      <rect width="36" height="36" rx="11" fill="#FFF0F5" stroke="#FBCFE8" strokeWidth="1.2" />
      {/* Fresh green carrot leaves */}
      <path
        d="M19.8 5.2c-.3 2.1.4 3.6 1.8 4.6-1.6-.1-2.9.6-3.8 1.9-.1-1.7.5-3.3 1.7-4.4-1 .2-2 .9-2.7 1.9.7-1.7 1.8-3.3 3-4z"
        fill="#43A047"
      />
      <path
        d="M22.2 6.3c1 1.3 1.2 2.9.7 4.2 1.1-.8 1.7-2.1 1.5-3.5-.8.1-1.6.4-2.2.8z"
        fill="#66BB6A"
      />
      {/* Signature pink carrot body */}
      <path
        d="M21.2 10.6c2.6 1.2 4.6 5.2 2.8 11.1-1 3.4-3.3 6.7-5.8 8.7-.4.3-1 .1-1.2-.3-2.4-4.5-3.8-8.7-3.3-12.6.4-3.7 2.9-6.6 5.5-7.4.6-.2 1.3-.1 2 .5z"
        fill="#E91E63"
      />
      {/* Soft coral-pink highlight */}
      <path
        d="M19.8 12.7c1.4.6 2.6 2.7 2.3 5.7-.2 2-1.1 3.9-2.2 5.3-.2.3-.7.2-.8-.1.9-1.5 1.4-3.3 1.5-5 .2-2.2-.7-3.9-1.6-4.7-.2-.2 0-.6.8-1.2z"
        fill="#FF6090"
        opacity="0.85"
      />
      {/* Subtle carrot ridges */}
      <path
        d="M16.2 17.5h2.2M15.6 21.2h1.8"
        stroke="#FCE7F3"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
