import { useState } from "react";
import type { TypeInput } from "@/types/input";
import "./Input.css";


export const Input = ({
  id,
  type,
  clearable = true,
  placeholder,
  className = "input",
}: TypeInput) => {
  const [value, setValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;
  const isClearable = value && clearable;

  return (
      <div className = 'input-wrapper'>
        <input id = {id} className = {className} type = {inputType} value = {value} placeholder = {placeholder}
            onChange = {(e) => setValue(e.target.value)}/>
        {isClearable && (
            <button type = 'button' className = 'clear-btn' onClick = {() => setValue("")}>
              ✕ </button>
        )}
        {isPassword && (
            <button type = 'button' className = 'eye-btn' onClick = {() => setShowPassword((prev) => !prev)}>
              {showPassword ? "◠" : "⚆"}
            </button>
        )}
      </div>
  );
};
