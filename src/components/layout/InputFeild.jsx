import React from "react";

const InputField = ({
  label,
  id,
  type = "text",
  errors,
  register,
  required = false,
  message,
  className = "",
  min,
  placeholder = "",
}) => {
  return (
    <div className="flex w-full flex-col gap-1">

      {/* Label */}
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-semibold text-slate-700"
        >
          {label}
        </label>
      )}

      {/* Input */}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className={`
          px-3 py-2 rounded-md border bg-transparent text-slate-800 outline-none
          focus:ring-2 focus:ring-green-500
          ${errors?.[id] ? "border-red-500" : "border-slate-300"}
          ${className}
        `}
        {...register(id, {
          required: required
            ? { value: true, message }
            : false,

          minLength: min
            ? { value: min, message: `Minimum ${min} characters required` }
            : undefined,

          pattern:
            type === "email"
              ? {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                }
              : type === "url"
              ? {
                  value: /^(https?:\/\/)?([\w\-])+\.{1}([a-zA-Z]{2,63})([\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/,
                  message: "Please enter a valid URL",
                }
              : undefined,
        })}
      />

      {/* Error message */}
      {errors?.[id] && (
        <span className="text-xs text-red-500">
          {errors[id].message}
        </span>
      )}
    </div>
  );
};

export default InputField;
