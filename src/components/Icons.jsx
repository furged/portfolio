import React from 'react';

export function SkillIcon({ id }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4V5.9H12V6.7H7.3C7.3 6.7 5 6.4 5 9.8C5 13.2 7 13.1 7 13.1H8.4V11.3C8.4 11.3 8.3 9.3 10.4 9.3H13.7C13.7 9.3 15.6 9.3 15.6 7.4V3.9C15.6 3.9 15.9 2 11.9 2ZM10.1 3.3C10.5 3.3 10.8 3.6 10.8 4C10.8 4.4 10.5 4.7 10.1 4.7C9.7 4.7 9.4 4.4 9.4 4C9.4 3.6 9.7 3.3 10.1 3.3Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22C15.4 22 15.2 20.6 15.2 20.6V18.1H12V17.3H16.7C16.7 17.3 19 17.6 19 14.2C19 10.8 17 10.9 17 10.9H15.6V12.7C15.6 12.7 15.7 14.7 13.6 14.7H10.3C10.3 14.7 8.4 14.7 8.4 16.6V20.1C8.4 20.1 8.1 22 12.1 22ZM13.9 20.7C13.5 20.7 13.2 20.4 13.2 20C13.2 19.6 13.5 19.3 13.9 19.3C14.3 19.3 14.6 19.6 14.6 20C14.6 20.4 14.3 20.7 13.9 20.7Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            C++
          </text>
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.6" fill="#00758F" />
          <path d="M5 6V11C5 12.4 8.1 13.6 12 13.6C15.9 13.6 19 12.4 19 11V6" fill="#00758F" opacity="0.85" />
          <path d="M5 11V17C5 18.4 8.1 19.6 12 19.6C15.9 19.6 19 18.4 19 17V11" fill="#F29111" opacity="0.9" />
          <ellipse cx="12" cy="6" rx="7" ry="2.6" fill="#38A1C2" />
        </svg>
      );
    case 'ml':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="5" cy="7" r="2.2" fill="#1F2937" />
          <circle cx="5" cy="17" r="2.2" fill="#1F2937" />
          <circle cx="12" cy="5" r="2.2" fill="#000080" />
          <circle cx="12" cy="12" r="2.2" fill="#000080" />
          <circle cx="12" cy="19" r="2.2" fill="#000080" />
          <circle cx="19" cy="12" r="2.5" fill="#4B0082" />
          <path d="M7 7L10 5M7 7L10 12M7 17L10 12M7 17L10 19M14 5L17 11M14 12H16.5M14 19L17 13" stroke="#4B5563" strokeWidth="1.2" />
        </svg>
      );
    case 'dl':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="3" y="4" width="4" height="16" rx="1" fill="#000080" />
          <rect x="10" y="6" width="4" height="12" rx="1" fill="#3B008C" />
          <rect x="17" y="8" width="4" height="8" rx="1" fill="#6D28D9" />
          <path d="M7 8H10M7 16H10M14 10H17M14 14H17" stroke="#111111" strokeWidth="1.3" />
        </svg>
      );
    case 'tensorflow':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M12 2L3.5 6.8V10.6L10 7V21L13.4 19.1V13.8L16.4 15.5V12.1L13.4 10.4V7L20.5 10.6V6.8L12 2Z" fill="#FF6F00" />
        </svg>
      );
    case 'pytorch':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M16.2 7.2L14.5 8.9C16.1 10.5 16.1 13.1 14.5 14.7C12.9 16.3 10.3 16.3 8.7 14.7C7.1 13.1 7.1 10.5 8.7 8.9L12.1 5.5V2L7 7.1C4.4 9.7 4.4 13.9 7 16.5C9.6 19.1 13.8 19.1 16.4 16.5C19 13.9 19 9.7 16.2 7.2Z"
            fill="#EE4C2C"
          />
          <circle cx="15" cy="5.8" r="1.4" fill="#EE4C2C" />
        </svg>
      );
    case 'sklearn':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="9.5" cy="12.5" r="6" fill="#F7931E" opacity="0.9" />
          <circle cx="15.5" cy="10.5" r="4.8" fill="#3499CD" opacity="0.9" />
          <text x="12" y="14" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="700" fontFamily="sans-serif">
            sk
          </text>
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <polygon points="12,2.5 20.5,7.2 12,11.8 3.5,7.2" fill="#4DABCF" />
          <polygon points="3.5,7.2 12,11.8 12,21.5 3.5,16.8" fill="#4D77CF" />
          <polygon points="20.5,7.2 12,11.8 12,21.5 20.5,16.8" fill="#1E3A8A" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="6" y="4" width="2.6" height="6" fill="#150458" />
          <rect x="6" y="12" width="2.6" height="8" fill="#150458" />
          <rect x="10.5" y="7" width="2.6" height="2.6" fill="#E70488" />
          <rect x="10.5" y="12" width="2.6" height="2.6" fill="#FFCA00" />
          <rect x="15" y="4" width="2.6" height="12" fill="#150458" />
          <rect x="15" y="17.5" width="2.6" height="2.5" fill="#150458" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="2" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.2" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.8" r="1.4" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 8.2V15.8M12 10L15.5 12" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case 'github':
    default:
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            fill="#181717"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.02 9.52 21.71 9.52 21.44C9.52 21.2 9.51 20.39 9.51 19.54C7 20.01 6.35 18.91 6.15 18.33C6.04 18.04 5.55 17.14 5.12 16.9C4.77 16.71 4.27 16.24 5.11 16.23C5.9 16.22 6.47 16.98 6.66 17.29C7.57 18.85 9.02 18.41 9.6 18.14C9.69 17.47 9.95 17.02 10.24 16.76C8.02 16.5 5.69 15.62 5.69 11.72C5.69 10.61 6.08 9.69 6.72 8.98C6.62 8.72 6.27 7.67 6.82 6.25C6.82 6.25 7.66 5.98 9.57 7.3C10.37 7.07 11.22 6.96 12.07 6.96C12.92 6.96 13.77 7.07 14.57 7.3C16.48 5.97 17.32 6.25 17.32 6.25C17.87 7.67 17.52 8.72 17.42 8.98C18.06 9.69 18.45 10.6 18.45 11.72C18.45 15.63 16.11 16.5 13.88 16.76C14.25 17.08 14.57 17.7 14.57 18.67C14.57 20.05 14.56 21.16 14.56 21.44C14.56 21.71 14.74 22.03 15.25 21.93C19.14 20.58 22 16.74 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
  }
}

export function SocialIcon({ id }) {
  switch (id) {
    case 'github':
      return <SkillIcon id="github" />;
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="none" stroke="#111111" strokeWidth="1.8" />
          <circle cx="7.5" cy="8" r="1.3" fill="#111111" />
          <rect x="6.4" y="10.5" width="2.2" height="7" fill="#111111" />
          <path d="M11.2 17.5V10.5H13.3V11.6C13.8 10.8 14.7 10.3 15.7 10.3C17.4 10.3 18.3 11.4 18.3 13.5V17.5H16.1V13.8C16.1 12.8 15.7 12.2 14.8 12.2C13.9 12.2 13.4 12.8 13.4 13.8V17.5H11.2Z" fill="#111111" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="none" stroke="#111111" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="#111111" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="#111111" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M14.8 4.2L7.2 11.8C5.9 13.1 5.9 15.2 7.2 16.5L10.3 19.6C11.6 20.9 13.7 20.9 15 19.6L17.4 17.2" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <path d="M11 13.5H18.5" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'kaggle':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M6.5 4V20M6.5 13L14.5 5.5M9.5 10.5L16.5 20" stroke="#111111" strokeWidth="2.3" strokeLinecap="square" />
        </svg>
      );
    case 'huggingface':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#111111" strokeWidth="1.8" />
          <circle cx="9.2" cy="10.2" r="1.1" fill="#111111" />
          <circle cx="14.8" cy="10.2" r="1.1" fill="#111111" />
          <path d="M8.5 14C9.5 15.8 14.5 15.8 15.5 14" fill="none" stroke="#111111" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'email':
    default:
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" fill="none" stroke="#111111" strokeWidth="1.8" />
          <path d="M3 6L12 13L21 6" fill="none" stroke="#111111" strokeWidth="1.8" />
        </svg>
      );
  }
}
