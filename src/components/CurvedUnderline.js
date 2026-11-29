'use client'

export default function CurvedUnderline({ className = "w-28 sm:w-40 h-3 mx-auto mt-2.5 text-[#6B4E9E]" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 190 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Primary stylish curved stroke */}
      <path
        d="M4 8.5C50 2.5 140 2 186 7.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Secondary subtle echo flourish */}
      <path
        d="M30 10.5C75 5.5 130 5 165 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  )
}

export function CurvedWordUnderline({ className = "-bottom-2 left-0 w-full h-2.5 text-[#6B4E9E]" }) {
  return (
    <svg
      className={`absolute ${className} pointer-events-none`}
      viewBox="0 0 190 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M4 8.5C50 2.5 140 2 186 7.5"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
