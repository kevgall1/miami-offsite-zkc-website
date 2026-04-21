/**
 * Decorative SVGs: stylized Miami-area map + palm silhouettes (not for navigation).
 */
export function MiamiDecor() {
  return (
    <div className="miami-decor" aria-hidden>
      <svg
        className="miami-decor__map"
        viewBox="0 0 900 520"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="miamiMapFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.07" />
            <stop offset="55%" stopColor="#b24bff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ff2e97" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="miamiMapStroke" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff2e97" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Mainland / Miami-Dade west & south — schematic land mass */}
        <path
          fill="url(#miamiMapFill)"
          stroke="url(#miamiMapStroke)"
          strokeWidth="1.2"
          d="M 40 420 L 38 280 Q 45 220 120 200 L 260 185 Q 340 175 400 195
             L 455 230 Q 480 265 472 310 L 465 380 Q 458 440 420 465
             L 320 488 L 180 495 L 55 455 Z"
        />

        {/* Biscayne Bay negative space suggested by inner coast hint */}
        <path
          fill="none"
          stroke="rgba(0, 245, 255, 0.18)"
          strokeWidth="0.9"
          strokeDasharray="6 10"
          d="M 400 195 Q 430 240 445 295 L 458 360"
        />

        {/* Miami Beach / barrier island — east */}
        <path
          fill="url(#miamiMapFill)"
          stroke="url(#miamiMapStroke)"
          strokeWidth="1.2"
          d="M 485 165 L 720 140 Q 780 138 820 155 L 848 185 Q 862 220 855 255
             L 838 305 Q 800 318 740 312 L 520 285 Q 492 270 478 245 L 472 210 Q 475 180 485 165 Z"
        />

        {/* Key Biscayne hint — small south-east lobe */}
        <ellipse
          cx="780"
          cy="380"
          rx="42"
          ry="28"
          fill="url(#miamiMapFill)"
          stroke="url(#miamiMapStroke)"
          strokeWidth="1"
          transform="rotate(-12 780 380)"
        />

        {/* Grid / boulevard suggestion */}
        <g opacity="0.35" stroke="rgba(244, 213, 141, 0.15)" strokeWidth="0.6">
          <line x1="120" y1="320" x2="380" y2="300" />
          <line x1="200" y1="380" x2="420" y2="360" />
          <line x1="520" y1="220" x2="760" y2="200" />
        </g>
      </svg>

      <PalmTree
        className="miami-decor__palm miami-decor__palm--left"
        gradId="palm-a"
      />
      <PalmTree
        className="miami-decor__palm miami-decor__palm--right"
        gradId="palm-b"
      />
    </div>
  )
}

function PalmTree({ className, gradId }: { className: string; gradId: string }) {
  const frond = `${gradId}-frond`
  const trunk = `${gradId}-trunk`
  return (
    <svg
      className={className}
      viewBox="0 0 200 320"
      preserveAspectRatio="xMidYMax meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={frond} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0d3d2e" />
          <stop offset="50%" stopColor="#1a6b52" />
          <stop offset="100%" stopColor="#0f4a38" />
        </linearGradient>
        <linearGradient id={trunk} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3d2914" />
          <stop offset="100%" stopColor="#5c3d1f" />
        </linearGradient>
      </defs>

      {/* Fronds */}
      <g fill={`url(#${frond})`} stroke="rgba(0, 245, 255, 0.12)" strokeWidth="0.5">
        <path d="M 100 118 C 55 95 20 130 18 175 C 35 150 70 135 100 125 Z" />
        <path d="M 100 118 C 145 95 180 130 182 175 C 165 150 130 135 100 125 Z" />
        <path d="M 100 108 C 48 78 8 105 5 155 C 28 128 65 118 100 112 Z" />
        <path d="M 100 108 C 152 78 192 105 195 155 C 172 128 135 118 100 112 Z" />
        <path d="M 100 98 C 62 58 22 82 15 128 C 42 102 72 95 100 92 Z" />
        <path d="M 100 98 C 138 58 178 82 185 128 C 158 102 128 95 100 92 Z" />
        <path d="M 100 88 C 78 42 38 55 28 95 C 52 78 78 82 100 85 Z" />
        <path d="M 100 88 C 122 42 162 55 172 95 C 148 78 122 82 100 85 Z" />
      </g>

      {/* Trunk */}
      <path
        fill={`url(#${trunk})`}
        d="M 88 125 Q 92 200 84 300 L 96 312 Q 104 305 108 298
           L 116 125 Q 108 118 100 118 Q 92 118 88 125 Z"
      />
    </svg>
  )
}
