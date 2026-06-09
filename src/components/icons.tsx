import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export function GooglePlayIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="134 307.5 32 32"
      width={size}
      height={size}
      {...props}
    >
      <g transform="matrix(.181794 0 0 .181794 111.21426 251.37762)">
        <linearGradient
          y2="434.291"
          x2="100.359"
          y1="319.454"
          x1="215.196"
          gradientUnits="userSpaceOnUse"
          id="google-play-grad-a"
        >
          <stop offset="0" stopColor="#00a0ff" />
          <stop offset=".007" stopColor="#00a1ff" />
          <stop offset=".26" stopColor="#00beff" />
          <stop offset=".512" stopColor="#00d2ff" />
          <stop offset=".76" stopColor="#00dfff" />
          <stop offset="1" stopColor="#00e3ff" />
        </linearGradient>
        <path
          d="M137.5 311.5c-2 2.1-3.2 5.4-3.2 9.6v151.3c0 4.2 1.2 7.5 3.2 9.6l.5.5 84.8-84.8v-2L138 310.9z"
          fill="url(#google-play-grad-a)"
        />
        <linearGradient
          y2="396.75"
          x2="132.007"
          y1="396.75"
          x1="297.578"
          gradientUnits="userSpaceOnUse"
          id="google-play-grad-b"
        >
          <stop offset="0" stopColor="#ffe000" />
          <stop offset=".409" stopColor="#ffbd00" />
          <stop offset=".775" stopColor="orange" />
          <stop offset="1" stopColor="#ff9c00" />
        </linearGradient>
        <path
          d="M251 426l-28.2-28.3v-2l28.3-28.3.6.4 33.5 19c9.6 5.4 9.6 14.3 0 19.8l-33.5 19z"
          fill="url(#google-play-grad-b)"
        />
        <linearGradient
          y2="568.208"
          x2="80.242"
          y1="412.481"
          x1="235.969"
          gradientUnits="userSpaceOnUse"
          id="google-play-grad-c"
        >
          <stop offset="0" stopColor="#ff3a44" />
          <stop offset="1" stopColor="#c31162" />
        </linearGradient>
        <path
          d="M251.7 425.6l-28.9-28.9-85.3 85.3c3.1 3.3 8.4 3.8 14.2.4l100-56.8"
          fill="url(#google-play-grad-c)"
        />
        <linearGradient
          y2="330.609"
          x2="185.559"
          y1="261.07"
          x1="116.02"
          gradientUnits="userSpaceOnUse"
          id="google-play-grad-d"
        >
          <stop offset="0" stopColor="#32a071" />
          <stop offset=".069" stopColor="#2da771" />
          <stop offset=".476" stopColor="#15cf74" />
          <stop offset=".801" stopColor="#06e775" />
          <stop offset="1" stopColor="#00f076" />
        </linearGradient>
        <path
          d="M251.7 367.9l-100-56.8c-5.9-3.3-11.1-2.9-14.2.4l85.3 85.3z"
          fill="url(#google-play-grad-d)"
        />
        <path
          d="M251 425l-99.3 56.4c-5.6 3.2-10.5 3-13.7.1l-.5.5.5.5c3.2 2.9 8.2 3.1 13.7-.1l100-56.8z"
          opacity=".2"
        />
        <path
          d="M137.5 481c-2-2.1-3.2-5.4-3.2-9.6v1c0 4.2 1.2 7.5 3.2 9.6l.5-.5zm147.6-75.4L251 425l.6.6 33.5-19c4.8-2.7 7.2-6.3 7.2-9.9-.4 3.3-2.8 6.4-7.2 8.9z"
          opacity=".12"
        />
        <path
          d="M151.7 312l133.4 75.8c4.3 2.5 6.8 5.6 7.2 8.9 0-3.6-2.4-7.2-7.2-9.9L151.7 311c-9.6-5.4-17.4-.9-17.4 10v1c0-10.9 7.8-15.4 17.4-10z"
          opacity=".25"
          fill="#fff"
        />
      </g>
    </svg>
  );
}

export function AppStoreIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="currentColor"
      {...props}
    >
      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
    </svg>
  );
}
