"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react"; // 👈 you can replace these with any icons

interface InputProps {
  label: string;
  type?: string;
  placeholder: string;
  IconData: React.ElementType; // Left-side icon (optional)
  showPasswordToggle?: boolean; // 👈 Enable toggle for password fields
}

export default function TextInputComp({
  label,
  type = "text",
  placeholder,
  IconData,
  showPasswordToggle = false,
}: InputProps) {
  const hasIcon = Boolean(IconData);
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordType = type === "password";
  const inputType =
    showPasswordToggle && isPasswordType
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor={`${label}-input`}>{label}</Label>

      <div className="relative">
        {/* Left Icon */}
        {hasIcon && (
          <IconData className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
        )}

        {/* Input Field */}
        <Input
          id={`${label}-input`}
          type={inputType}
          placeholder={placeholder}
          className={`${hasIcon ? "pl-10" : ""} ${
            showPasswordToggle ? "pr-10" : ""
          }`}
        />

        {/* Right Eye Icon */}
        {showPasswordToggle && isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
