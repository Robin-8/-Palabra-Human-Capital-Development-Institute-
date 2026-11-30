export function PalabraEmblem({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left Person (Off-White) */}
      <circle cx="34" cy="24" r="8.5" fill="#ECEFF1" />
      <path
        d="M12 46C22 42 29 36 33 34C37 33 41 37 39 45L33 65L25 61L29 44C23 46 17 47 12 46Z"
        fill="#ECEFF1"
      />

      {/* Right Person (Off-White) */}
      <circle cx="86" cy="24" r="8.5" fill="#ECEFF1" />
      <path
        d="M108 46C98 42 91 36 87 34C83 33 79 37 81 45L87 65L95 61L91 44C97 46 103 47 108 46Z"
        fill="#ECEFF1"
      />

      {/* Center Person (Cyan Blue) */}
      <circle cx="60" cy="14" r="10.5" fill="#23ACE0" />
      {/* Left Torso/Arm */}
      <path
        d="M27 48C38 41 46 31 53 30C57 30 58 36 55 46L47 68L38 64L45 44C39 47 33 48 27 48Z"
        fill="#23ACE0"
      />
      {/* Right Torso/Arm */}
      <path
        d="M93 48C82 41 74 31 67 30C63 30 62 36 65 46L73 68L82 64L75 44C81 47 87 48 93 48Z"
        fill="#23ACE0"
      />
      {/* Center White Tie */}
      <path d="M60 28L56.5 46L60 54L63.5 46L60 28Z" fill="#ECEFF1" />
    </svg>
  );
}
