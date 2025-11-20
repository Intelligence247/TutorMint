export function TutorMintLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Gradient definition */}
      <defs>
        <linearGradient id="tutorMintGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0077D1" />
          <stop offset="100%" stopColor="#005EA8" />
        </linearGradient>
      </defs>

      {/* Main circle background */}
      <circle cx="20" cy="20" r="20" fill="url(#tutorMintGradient)" opacity="0.1" />

      {/* Book/Mint leaf shape - left side */}
      <path d="M 12 10 Q 12 14 12 20 Q 12 26 16 30 Q 14 28 14 24 Q 14 18 16 14 Q 14 12 12 10 Z" fill="#0077D1" />

      {/* Book/Mint leaf shape - right side */}
      <path d="M 28 10 Q 28 14 28 20 Q 28 26 24 30 Q 26 28 26 24 Q 26 18 24 14 Q 26 12 28 10 Z" fill="#FF8600" />

      {/* Center accent - knowledge/learning symbol */}
      <circle cx="20" cy="20" r="6" fill="none" stroke="#0077D1" strokeWidth="1.5" />
      <line x1="20" y1="16" x2="20" y2="24" stroke="#0077D1" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="20" x2="24" y2="20" stroke="#0077D1" strokeWidth="1.5" strokeLinecap="round" />

      {/* Orange accent dot */}
      <circle cx="26" cy="14" r="1.5" fill="#FF8600" />
    </svg>
  )
}

export function TutorMintLogoText({ className = "flex items-center gap-2" }: { className?: string }) {
  return (
    <div className={className}>
      <TutorMintLogo className="w-8 h-8" />
      <span className="text-xl font-bold bg-gradient-to-r from-[#0077D1] to-[#005EA8] bg-clip-text text-transparent">
        TutorMint
      </span>
    </div>
  )
}
