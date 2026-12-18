import React from "react";

// Muso.ai badge in the same shape as the Phosphor icons (size + style props).
export default function MusoLogo({ size = 20, style }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 256 256" fill="currentColor" style={style} role="img" aria-label="Muso">
      <path d="M128 24a104 104 0 1 0 104 104A104.12 104.12 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88 88.1 88.1 0 0 1-88 88Z" />
      <path d="M76 172V84h20l32 46 32-46h20v88h-20v-56l-32 44-32-44v56Z" />
    </svg>
  );
}
