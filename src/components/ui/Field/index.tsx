import React from "react";

const Field = ({
  label,
  htmlFor,
  error,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium">
      {label}
    </label>
    {children}
    {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
    {error && (
      <p className="mt-1 text-xs text-red-600" role="alert">
        {error}
      </p>
    )}
  </div>
);

export default Field;
