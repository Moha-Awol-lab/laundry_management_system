import React from "react";

export default function AyermedaLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.5l-1.4 1.4c-.2.2-.2.6 0 .8L8 13l-3.5 3.5-2.2-.8c-.3-.1-.6 0-.8.2L.5 17c-.2.2-.2.6 0 .8l3.6 1.8 1.8 3.6c.2.2.6.2.8 0l1.1-1.1c.2-.2.3-.5.2-.8l-.8-2.2L11 16l4 5.7c.2.3.6.3.8 0l1.4-1.4c.3-.2.6-.6.5-1.1z" />
      <path d="M 2 22 Q 12 18 22 22" />
    </svg>
  );
}
