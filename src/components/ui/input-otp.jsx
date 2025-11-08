/**
 * Файл: input-otp.jsx
 * Компонент: InputOTP - Ввод OTP кода
 * 
 * Назначение:
 * Ввод одноразового пароля (OTP) для двухфакторной аутентификации.
 * Требует библиотеку 'input-otp'.
 */

"use client";

import * as React from "react";
import "./input-otp.css";

function InputOTP({ className = "", length = 6, ...props }) {
  const [values, setValues] = React.useState(Array(length).fill(""));
  
  return (
    <div
      className={`input-otp ${className}`.trim()}
      {...props}
    >
      {values.map((_, index) => (
        <input
          key={index}
          type="text"
          maxLength={1}
          className="input-otp-slot"
        />
      ))}
    </div>
  );
}

function InputOTPGroup({ className = "", ...props }) {
  return (
    <div
      className={`input-otp-group ${className}`.trim()}
      {...props}
    />
  );
}

function InputOTPSlot({ className = "", ...props }) {
  return (
    <input
      type="text"
      maxLength={1}
      className={`input-otp-slot ${className}`.trim()}
      {...props}
    />
  );
}

function InputOTPSeparator({ ...props }) {
  return (
    <span className="input-otp-separator" {...props}>
      -
    </span>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
