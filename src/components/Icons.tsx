import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function LogoWordmark(props: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="90"
      height="30"
      fill="none"
      viewBox="0 0 140 34"
      aria-hidden="true"
      {...props}
    >
      <path
        fill="currentColor"
        d="M125.035 8.098h-16.52v17.795h16.52v6.098h-23.052V2h23.052zm-.003 8.985-5.115 4.815-4.815-4.815 4.815-4.815zM87.946 2.013l11.133 29.975H92.25l-2.72-7.116H77.376l-2.491 7.116h-7.11l11.49-29.975zm-4.842 6.661-3.736 10.844h8.37L83.951 8.674zM55.596 2c7.436 0 9.665 2.483 9.666 9.578 0 5.128-1.465 7.481-5.59 8.855l5.626 11.552h-7.183l-5.195-10.78h-6.978l.006 10.78v.003h-6.414V2zm-9.647 5.972v7.445h8.728v-.003c2.184 0 3.839-.735 3.839-2.666v-2.11c0-1.93-1.655-2.666-3.839-2.666z"
      />
      <path fill="currentColor" d="M26.09 8.107h9.594V2.012H9.964v6.095h9.597V32h6.529z" />
    </svg>
  );
}

export function LogoMark(props: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      fill="none"
      viewBox="0 0 32 32"
      aria-hidden="true"
      {...props}
    >
      <path fill="currentColor" d="M2 2h28v19H2z" />
      <path fill="currentColor" d="M2 2h5v28H2z" />
      <path fill="currentColor" d="M25 2h5v23h-5z" />
      <path fill="currentColor" d="M7 24h18v6H7z" />
      <path fill="#0a0b0d" d="M9 7h17v14H9z" />
      <path fill="currentColor" d="m13.2 11 2.2 3-2.2 3-2.2-3zm8.6 0 2.2 3-2.2 3-2.2-3z" />
    </svg>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="m4 6 4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" {...props}>
      <path
        d="M9 2.5v8.2m0 0 3.2-3.2M9 10.7 5.8 7.5M3.2 12.5v1.6c0 .8.6 1.4 1.4 1.4h8.8c.8 0 1.4-.6 1.4-1.4v-1.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M2.5 8h11m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M13.5 8h-11m0 0 4-4m-4 4 4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 13V3m0 0L4 7m4-4 4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="m3.5 3.5 9 9m0-9-9 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3 6h14M3 10h14M3 14h14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PoliceBadge(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 1.5 14 3v5.2c0 3.1-2.5 5.2-6 6.3-3.5-1.1-6-3.2-6-6.3V3l6-1.5Z"
        fill="#2f6fed"
      />
      <path
        d="m8 4.3.8 1.7 1.9.2-1.4 1.3.4 1.9L8 8.5l-1.7.9.4-1.9-1.4-1.3 1.9-.2L8 4.3Z"
        fill="#ffd75e"
      />
    </svg>
  );
}

const gradientStops = (
  <>
    <stop stopColor="#3EE1A3" />
    <stop offset="0.36" stopColor="#32F08C" />
    <stop offset="0.716" stopColor="#60F2BD" />
    <stop offset="1" stopColor="#A0FDE7" />
  </>
);

export function SecurityIcon({ name, ...props }: IconProps & { name: 'privacy' | 'access' | 'region' }) {
  if (name === 'privacy') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="33" height="32" fill="none" viewBox="0 0 33 32" aria-hidden="true" {...props}>
        <path
          fill="url(#security-privacy)"
          d="M27.3 16c0-5.965-4.835-10.8-10.8-10.8-4.077 0-7.622 2.262-9.46 5.6h3.993v2.4H3.301V5.466h2.398V8.41A13.18 13.18 0 0 1 16.5 2.8c7.29 0 13.2 5.91 13.2 13.2s-5.91 13.2-13.2 13.2c-5.749 0-10.638-3.674-12.45-8.8l-.398-1.132 2.262-.8.4 1.132c1.484 4.196 5.486 7.2 10.186 7.2 5.965 0 10.8-4.835 10.8-10.8m-12-6.533h2.4v6.037l3.648 3.648.85.848-1.698 1.697-.848-.85-4.351-4.35z"
        />
        <defs>
          <linearGradient id="security-privacy" x1="3.301" x2="29.699" y1="16" y2="16" gradientUnits="userSpaceOnUse">
            {gradientStops}
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (name === 'access') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="29" fill="none" viewBox="0 0 28 29" aria-hidden="true" {...props}>
        <path
          fill="url(#security-access)"
          d="M5.834 12.51v-1.05h-1.05v1.05zm16.333 0h1.05v-1.05h-1.05zm0 12.833v1.05h1.05v-1.05zm-16.333 0h-1.05v1.05h1.05zm11.783-12.834a1.05 1.05 0 1 0 2.1 0zm-9.333 0a1.05 1.05 0 1 0 2.1 0zm6.766 4.667v-1.05h-2.1v1.05zm-2.1 3.5v1.05h2.1v-1.05zM5.834 12.51v1.05h16.333v-2.1H5.834zm16.333 0h-1.05v12.834h2.1V12.509zm0 12.834v-1.05H5.834v2.1h16.333zm-16.333 0h1.05V12.509h-2.1v12.834zM18.667 9.009h-1.05v3.5h2.1v-3.5zm-9.333 3.5h1.05v-3.5h-2.1v3.5zM14 4.343v1.05a3.617 3.617 0 0 1 3.617 3.616h2.1A5.717 5.717 0 0 0 14 3.293zm0 0v-1.05a5.717 5.717 0 0 0-5.716 5.716h2.1A3.617 3.617 0 0 1 14 5.393zm0 12.833h-1.05v3.5h2.1v-3.5z"
        />
        <defs>
          <linearGradient id="security-access" x1="5.833" x2="22.167" y1="14.843" y2="14.843" gradientUnits="userSpaceOnUse">
            {gradientStops}
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="33" height="32" fill="none" viewBox="0 0 33 32" aria-hidden="true" {...props}>
      <path
        fill="url(#security-region)"
        d="m5.322 8.662 10.912-6.3.6-.346.6.345 10.911 6.301.602.346v13.986l-.602.346-10.912 6.299-.6.347-.6-.347-10.911-6.3-.6-.345V9.008zm11.512 18.55 9.712-5.605V10.393l-9.712-5.608-9.711 5.608v11.214zm-3.335-12.577.848.85 1.152 1.152 3.819-3.819.848-.85 1.697 1.698-6.363 6.363-3.698-3.697z"
      />
      <defs>
        <linearGradient id="security-region" x1="16.834" x2="16.834" y1="29.986" y2="2.016" gradientUnits="userSpaceOnUse">
          {gradientStops}
        </linearGradient>
      </defs>
    </svg>
  );
}
