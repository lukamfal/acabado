import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
}

export default function Button({ children, onClick, href }: ButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        className="button"
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className="button">
      {children}
    </button>
  );
}