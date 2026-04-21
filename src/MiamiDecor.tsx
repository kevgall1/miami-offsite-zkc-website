/**
 * Miami map art background (static image) + palm silhouettes.
 */
export function MiamiDecor() {
  return (
    <div className="miami-decor">
      <div className="miami-decor__map-wrap" aria-hidden>
        <div className="miami-decor__map-image" />
        <div className="miami-decor__map-tint" />
      </div>

      <PalmTree
        className="miami-decor__palm miami-decor__palm--left"
        gradId="palm-a"
        ariaHidden
      />
      <PalmTree
        className="miami-decor__palm miami-decor__palm--right"
        gradId="palm-b"
        ariaHidden
      />
    </div>
  )
}

function PalmTree({
  className,
  gradId,
  ariaHidden,
}: {
  className: string
  gradId: string
  ariaHidden?: boolean
}) {
  const frond = `${gradId}-frond`
  const trunk = `${gradId}-trunk`
  return (
    <svg
      className={className}
      viewBox="0 0 200 320"
      preserveAspectRatio="xMidYMax meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden ? true : undefined}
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

      <path
        fill={`url(#${trunk})`}
        d="M 88 125 Q 92 200 84 300 L 96 312 Q 104 305 108 298
           L 116 125 Q 108 118 100 118 Q 92 118 88 125 Z"
      />
    </svg>
  )
}
