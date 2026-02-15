"use client";

import type React from "react";

interface CustomButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  children: React.ReactNode;
  className?: string;
}

export const CustomButton = ({
  children,
  className = "",
  ...props
}: CustomButtonProps) => (
  <button
    className={`relative inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white transition-all duration-300 ease-in-out overflow-hidden group rounded-xl
    bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 border border-blue-600
    hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 hover:border-blue-700 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5
    active:scale-[0.98] active:shadow-none transform-gpu will-change-transform ${className}`}
    {...props}
  >
    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></span>
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  </button>
);

export const CustomOutlineButton = ({
  children,
  className = "",
  ...props
}: CustomButtonProps) => (
  <button
    className={`relative inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-gray-300 transition-all duration-300 ease-in-out overflow-hidden group rounded-xl
    bg-transparent border border-gray-600 backdrop-blur-sm
    hover:bg-gradient-to-r hover:from-gray-800/30 hover:to-blue-900/20 hover:border-blue-500 hover:text-blue-400 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5
    active:scale-[0.98] active:shadow-none transform-gpu will-change-transform ${className}`}
    {...props}
  >
    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></span>
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  </button>
);
