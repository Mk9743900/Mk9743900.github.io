import React from 'react';

export const RedSignatureMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 54C28 36 54 14 78 16C92 17 65 44 46 47C30 49 62 28 96 26C116 25 104 41 118 40C132 39 144 24 166 19"
      stroke="#DC2626"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11 62C48 53 102 42 152 31"
      stroke="#DC2626"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="155" cy="14" r="2.5" fill="#DC2626" />
  </svg>
);

export const RedWorkScribble: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 38L20 18L28 36L38 14"
      stroke="#DC2626"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M47 28C43 28 40 32 42 36C44 39 50 38 52 34C54 30 51 27 47 28Z"
      stroke="#DC2626"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M59 37L62 24C64 23 68 23 70 25"
      stroke="#DC2626"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M76 16L74 37M86 24L75 31L88 37"
      stroke="#DC2626"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 48C42 40 76 31 112 24"
      stroke="#DC2626"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);
