export default function Mark() {
  return (
    <svg
      aria-hidden="true"
      width="84"
      height="64"
      viewBox="0 0 100 76"
      fill="currentColor"
    >
      <text x="19" y="49" fontSize="55">
        M
      </text>
      <text x="52" y="61" fontSize="51">
        L
      </text>
      <g id="sprig">
        <path d="M32 63Q7 57 8 26" fill="none" stroke="currentColor" />
        <path d="M9 34Q4 24 12 16Q13 25 9 34M11 44Q1 39 2 30Q9 35 11 44M14 50Q12 41 18 34Q19 43 14 50M21 58Q9 57 6 48Q16 51 21 58M25 60Q18 55 21 48Q26 54 25 60" />
      </g>
      <use href="#sprig" transform="translate(100 0) scale(-1 1)" />
    </svg>
  );
}
