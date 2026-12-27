import React from 'react';

interface IconProps {
  className?: string;
}

export const PixelTerminal = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M2 3h20v18H2V3zm18 16V7H4v12h16zM6 9h2v2h2v2H8v2H6v-2h2v-2H6V9zm6 6h6v2h-6v-2z" />
  </svg>
);

export const PixelCopy = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M4 2h11v2H6v13H4V2zm4 4h12v16H8V6zm2 2v12h8V8h-8z" />
  </svg>
);

export const PixelCheck = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M18 6h2v2h-2V6zm-2 4V8h2v2h-2zm-2 2v-2h2v2h-2zm-2 2h2v-2h-2v2zm-2 2h2v-2h-2v2zm-2 0v2h2v-2H8zm-2-2h2v2H6v-2zm0 0H4v-2h2v2z" />
  </svg>
);

export const PixelTrash = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M9 2h6v2H9V2zM4 4h16v2H4V4zm2 4h12v14H6V8zm2 2v10h8V10H8zm2 2h2v6h-2v-6zm4 0h2v6h-2v-6z" />
  </svg>
);

export const PixelBookmark = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M6 2h12v20h-2v-2h-2v-2h-4v2H8v2H6V2zm2 2v14h2v-2h4v2h2V4H8z" />
  </svg>
);

export const PixelDownload = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M11 3h2v10h2v2h-2v2h-2v-2H9v-2h2V3zM7 11h2v2H7v-2zm8 0h2v2h-2v-2zM4 19h16v2H4v-2z" />
  </svg>
);

export const PixelUpload = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M11 5h2v2h2v2h2v2h-2V9h-2v10h-2V9H9v2H7V9h2V7h2V5zM4 19h16v2H4v-2z" />
  </svg>
);

export const PixelWand = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M15 2h2v2h-2V2zm4 2h2v2h-2V4zm-2 2h2v2h-2V6zm2 2h2v2h-2V8zM13 4h2v2h-2V4zm-2 4h2v2h-2V8zm-2 2h2v2H9v-2zm-2 2h2v2H7v-2zm-2 2h2v2H5v-2zm-2 2h2v4H3v-4zm2 2h2v2H5v-2z" />
  </svg>
);

export const PixelBan = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M6 2h12v2h2v2h2v12h-2v2h-2v2H6v-2H4v-2H2V6h2V4h2V2zm12 4H6v2h2v2h2v2h2v2h2v2h2v2h2V6zm-12 2v10h10v-2h-2v-2h-2v-2h-2v-2H8V8H6z" />
  </svg>
);

export const PixelGlobe = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M6 2h12v2h2v2h2v12h-2v2h-2v2H6v-2H4v-2H2V6h2V4h2V2zm2 2v4h3V4H8zm5 0v4h3V4h-3zM4 6v2h2V6H4zm14 0v2h2V6h-2zM4 10v4h2v-4H4zm4 0v4h3v-4H8zm5 0v4h3v-4h-3zm5 0v4h2v-4h-2zM4 16v2h2v-2H4zm4 0v4h3v-4H8zm5 0v4h3v-4h-3zm5 0v2h2v-2h-2z" />
  </svg>
);

export const PixelAlert = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M10 2h4v2h2v4h2v4h2v4h2v4H2v-4h2v-4h2V8h2V4h2V2zm2 2v4h-2v4H8v4H6v2h12v-2h-2v-4h-2V8h-2V4h-2zm-1 5h2v5h-2V9zm0 7h2v2h-2v-2z" />
  </svg>
);

export const PixelFile = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M4 2h10v2h2v2h2v2h2v14H4V2zm2 2v16h12V10h-6V4H6zm8 0v4h4V6h-2V4h-2z" />
  </svg>
);

export const PixelArrowUp = ({ className = 'w-4 h-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <path d="M11 4h2v2h2v2h2v2h-2V8h-2v12h-2V8H9v2H7V8h2V6h2V4z" />
  </svg>
);

