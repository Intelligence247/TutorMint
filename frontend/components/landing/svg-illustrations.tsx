export function MobileWalletIllustration() {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="300" fill="#FAFAFB" rx="16" />
      <rect x="50" y="40" width="200" height="280" rx="24" fill="#fff" stroke="#0077D1" strokeWidth="2" />
      <rect x="60" y="50" width="180" height="240" rx="16" fill="#f0f7ff" />
      <circle cx="80" cy="65" r="3" fill="#0077D1" />
      <circle cx="95" cy="65" r="3" fill="#0077D1" />
      <text x="150" y="70" textAnchor="middle" fill="#0077D1" fontSize="10" fontWeight="bold">9:41</text>
      <rect x="75" y="80" width="150" height="100" rx="12" fill="#0077D1" opacity="0.1" stroke="#0077D1" strokeWidth="1.5" />
      <text x="150" y="105" textAnchor="middle" fill="#0077D1" fontSize="14" fontWeight="bold">cUSD Balance</text>
      <text x="150" y="135" textAnchor="middle" fill="#0077D1" fontSize="20" fontWeight="bold">25.50</text>
      <circle cx="150" cy="270" r="8" fill="#0077D1" opacity="0.2" />
      <circle cx="240" cy="80" r="12" fill="#FF8600" opacity="0.3" />
      <text x="240" y="85" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">₵</text>
      <circle cx="240" cy="200" r="14" fill="#16A34A" opacity="0.6" />
      <path d="M 235 200 L 238 203 L 245 196" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function TutoringSessionIllustration() {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="300" fill="white" rx="16" />
      <rect x="40" y="50" width="220" height="160" rx="12" fill="#f0f7ff" stroke="#0077D1" strokeWidth="2" />
      <path d="M 80 210 L 100 195" stroke="#0077D1" strokeWidth="2" />
      <path d="M 220 210 L 200 195" stroke="#0077D1" strokeWidth="2" />
      <rect x="100" y="208" width="100" height="8" rx="4" fill="#0077D1" opacity="0.3" />
      <circle cx="130" cy="110" r="25" fill="#0077D1" opacity="0.15" />
      <path d="M 130 100 Q 120 95 115 100 Q 115 110 130 118 Q 145 110 145 100 Q 140 95 130 100" fill="#0077D1" opacity="0.3" />
      <rect x="180" y="85" width="20" height="30" rx="2" fill="none" stroke="#0077D1" strokeWidth="1.5" />
      <line x1="180" y1="92" x2="200" y2="92" stroke="#0077D1" strokeWidth="1" />
      <line x1="180" y1="98" x2="200" y2="98" stroke="#0077D1" strokeWidth="1" />
      <line x1="180" y1="104" x2="200" y2="104" stroke="#0077D1" strokeWidth="1" />
      <path d="M 80 160 L 82 166 L 88 168 L 82 170 L 80 176 L 78 170 L 72 168 L 78 166 Z" fill="#FF8600" opacity="0.4" />
      <circle cx="240" cy="60" r="8" fill="none" stroke="#0077D1" strokeWidth="1.5" opacity="0.3" />
      <line x1="240" y1="54" x2="240" y2="60" stroke="#0077D1" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <line x1="245" y1="60" x2="240" y2="60" stroke="#0077D1" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
    </svg>
  )
}

export function DirectPaymentIllustration() {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#0077D1" />
        </marker>
      </defs>
      <rect width="300" height="300" fill="#FAFAFB" rx="16" />
      <rect x="30" y="100" width="80" height="120" rx="8" fill="#0077D1" opacity="0.2" stroke="#0077D1" strokeWidth="2" />
      <text x="70" y="130" textAnchor="middle" fill="#0077D1" fontSize="12" fontWeight="bold">Learner</text>
      <circle cx="70" cy="165" r="6" fill="#FF8600" opacity="0.4" />
      <path d="M 115 160 L 185 160" stroke="#0077D1" strokeWidth="2" markerEnd="url(#arrowhead)" opacity="0.6" />
      <circle cx="150" cy="145" r="18" fill="white" stroke="#FF8600" strokeWidth="2" />
      <text x="150" y="152" textAnchor="middle" fill="#FF8600" fontSize="14" fontWeight="bold">8 cUSD</text>
      <rect x="190" y="100" width="80" height="120" rx="8" fill="#16A34A" opacity="0.2" stroke="#16A34A" strokeWidth="2" />
      <text x="230" y="130" textAnchor="middle" fill="#16A34A" fontSize="12" fontWeight="bold">Tutor</text>
      <circle cx="230" cy="165" r="6" fill="#FF8600" />
      <circle cx="150" cy="240" r="10" fill="#16A34A" opacity="0.1" />
      <path d="M 147 240 L 150 243 L 156 237" stroke="#16A34A" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    </svg>
  )
}

export function StepNumberIllustration({ step }: { step: number }) {
  const colors = ["#0077D1", "#FF8600", "#16A34A"]
  const color = colors[step - 1]

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="55" fill={color} opacity="0.1" stroke={color} strokeWidth="2" />
      <circle cx="60" cy="60" r="45" fill="white" />
      <text x="60" y="75" textAnchor="middle" fill={color} fontSize="48" fontWeight="bold">
        {step}
      </text>
    </svg>
  )
}

export function HeroFloatingElementsIllustration() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="60" fill="#0077D1" opacity="0.08" />
      <circle cx="300" cy="280" r="80" fill="#FF8600" opacity="0.06" />
      <circle cx="350" cy="80" r="45" fill="#16A34A" opacity="0.05" />
      <circle cx="80" cy="60" r="28" fill="#0077D1" opacity="0.1" stroke="#0077D1" strokeWidth="1.5" />
      <circle cx="80" cy="50" r="6" fill="#0077D1" opacity="0.7" />
      <path d="M 70 60 Q 80 70 90 60" stroke="#0077D1" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
      <rect x="140" y="160" width="120" height="80" rx="8" fill="#0077D1" opacity="0.1" stroke="#0077D1" strokeWidth="1" />
      <text x="200" y="195" textAnchor="middle" fill="#0077D1" fontSize="16" fontWeight="bold">30 min</text>
      <text x="200" y="215" textAnchor="middle" fill="#0077D1" fontSize="12" opacity="0.7">lessons</text>
      <circle cx="320" cy="100" r="24" fill="#16A34A" opacity="0.12" stroke="#16A34A" strokeWidth="2" />
      <path d="M 312 100 L 318 106 L 332 92" stroke="#16A34A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      <circle cx="120" cy="320" r="16" fill="#FF8600" opacity="0.15" />
      <circle cx="140" cy="330" r="14" fill="#FF8600" opacity="0.2" />
      <circle cx="160" cy="320" r="12" fill="#FF8600" opacity="0.18" />
    </svg>
  )
}

export function FeaturesBackgroundIllustration() {
  return (
    <svg viewBox="0 0 1200 200" className="w-full h-full absolute inset-0" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0077D1" stopOpacity="0" />
          <stop offset="50%" stopColor="#0077D1" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0077D1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M 0 100 Q 300 50 600 100 T 1200 100" stroke="url(#lineGrad)" strokeWidth="2" fill="none" />
      <circle cx="300" cy="100" r="3" fill="#0077D1" opacity="0.3" />
      <circle cx="600" cy="100" r="3" fill="#FF8600" opacity="0.3" />
      <circle cx="900" cy="100" r="3" fill="#16A34A" opacity="0.3" />
    </svg>
  )
}

export function CommunityIllustration() {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="300" fill="white" rx="16" />
      <circle cx="150" cy="150" r="20" fill="#0077D1" opacity="0.2" stroke="#0077D1" strokeWidth="2" />
      <circle cx="150" cy="150" r="14" fill="#0077D1" />
      <text x="150" y="157" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">TM</text>
      <circle cx="150" cy="60" r="12" fill="#16A34A" opacity="0.18" stroke="#16A34A" strokeWidth="1.5" />
      <circle cx="150" cy="60" r="8" fill="#16A34A" opacity="0.6" />
      <circle cx="80" cy="85" r="12" fill="#0077D1" opacity="0.18" stroke="#0077D1" strokeWidth="1.5" />
      <circle cx="80" cy="85" r="8" fill="#0077D1" opacity="0.6" />
      <circle cx="220" cy="85" r="12" fill="#FF8600" opacity="0.18" stroke="#FF8600" strokeWidth="1.5" />
      <circle cx="220" cy="85" r="8" fill="#FF8600" opacity="0.6" />
      <circle cx="80" cy="215" r="12" fill="#0077D1" opacity="0.18" stroke="#0077D1" strokeWidth="1.5" />
      <circle cx="80" cy="215" r="8" fill="#0077D1" opacity="0.6" />
      <circle cx="220" cy="215" r="12" fill="#16A34A" opacity="0.18" stroke="#16A34A" strokeWidth="1.5" />
      <circle cx="220" cy="215" r="8" fill="#16A34A" opacity="0.6" />
      <circle cx="150" cy="240" r="12" fill="#FF8600" opacity="0.18" stroke="#FF8600" strokeWidth="1.5" />
      <circle cx="150" cy="240" r="8" fill="#FF8600" opacity="0.6" />
      <line x1="150" y1="150" x2="150" y2="60" stroke="#0077D1" strokeWidth="1.5" opacity="0.3" />
      <line x1="150" y1="150" x2="80" y2="85" stroke="#0077D1" strokeWidth="1.5" opacity="0.3" />
      <line x1="150" y1="150" x2="220" y2="85" stroke="#0077D1" strokeWidth="1.5" opacity="0.3" />
      <line x1="150" y1="150" x2="80" y2="215" stroke="#0077D1" strokeWidth="1.5" opacity="0.3" />
      <line x1="150" y1="150" x2="220" y2="215" stroke="#0077D1" strokeWidth="1.5" opacity="0.3" />
      <line x1="150" y1="150" x2="150" y2="240" stroke="#0077D1" strokeWidth="1.5" opacity="0.3" />
    </svg>
  )
}

export function SecurityIllustration() {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="300" fill="#FAFAFB" rx="16" />
      <path d="M 150 50 L 220 90 L 220 170 Q 150 230 150 230 Q 80 170 80 170 L 80 90 Z" fill="#0077D1" opacity="0.1" stroke="#0077D1" strokeWidth="2" />
      <rect x="115" y="130" width="70" height="50" rx="6" fill="none" stroke="#0077D1" strokeWidth="2" opacity="0.8" />
      <path d="M 130 130 Q 130 100 150 100 Q 170 100 170 130" fill="none" stroke="#0077D1" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      <circle cx="150" cy="160" r="4" fill="#0077D1" opacity="0.8" />
      <circle cx="60" cy="120" r="12" fill="#16A34A" opacity="0.1" />
      <path d="M 55 120 L 58 123 L 64 117" stroke="#16A34A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      <circle cx="240" cy="120" r="12" fill="#16A34A" opacity="0.1" />
      <path d="M 235 120 L 238 123 L 244 117" stroke="#16A34A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    </svg>
  )
}

export function GlobalReachIllustration() {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="300" fill="white" rx="16" />
      <circle cx="150" cy="150" r="70" fill="none" stroke="#0077D1" strokeWidth="1.5" opacity="0.3" />
      <circle cx="150" cy="150" r="65" fill="#0077D1" opacity="0.05" />
      <circle cx="150" cy="110" r="50" fill="none" stroke="#0077D1" strokeWidth="0.8" opacity="0.2" />
      <circle cx="150" cy="150" r="65" fill="none" stroke="#0077D1" strokeWidth="0.8" opacity="0.2" />
      <circle cx="150" cy="190" r="50" fill="none" stroke="#0077D1" strokeWidth="0.8" opacity="0.2" />
      <path d="M 150 85 Q 130 150 150 215" stroke="#0077D1" strokeWidth="0.8" opacity="0.2" fill="none" />
      <path d="M 150 85 Q 170 150 150 215" stroke="#0077D1" strokeWidth="0.8" opacity="0.2" fill="none" />
      <circle cx="150" cy="120" r="4" fill="#FF8600" />
      <circle cx="130" cy="145" r="3" fill="#FF8600" opacity="0.7" />
      <circle cx="170" cy="160" r="3" fill="#FF8600" opacity="0.7" />
      <circle cx="145" cy="185" r="4" fill="#FF8600" />
      <circle cx="150" cy="150" r="85" fill="none" stroke="#16A34A" strokeWidth="1" opacity="0.2" />
      <circle cx="150" cy="150" r="100" fill="none" stroke="#16A34A" strokeWidth="0.8" opacity="0.1" />
    </svg>
  )
}
