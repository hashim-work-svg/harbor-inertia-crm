import React from 'react';

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  //
}

export default function Logo(props: LogoProps) {
  return (
    <svg {...props} viewBox="0 0 210 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="3" width="36" height="36" rx="9" fill="#0D9488" />
      <path
        d="M19 10V31M13 17H25M12 24C12 27.866 15.134 31 19 31C22.866 31 26 27.866 26 24"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="11.5" r="2.2" fill="#FFFFFF" />
      <text
        x="48"
        y="27"
        fill="currentColor"
        fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
        fontSize="21"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        Harbor
      </text>
      <rect x="122" y="11" width="44" height="20" rx="5" fill="#14B8A6" fillOpacity="0.22" />
      <text
        x="144"
        y="25"
        textAnchor="middle"
        fill="#5EEAD4"
        fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.8"
      >
        CRM
      </text>
    </svg>
  );
}
