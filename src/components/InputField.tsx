import React from "react";

type InputFieldProps = {
    type: string;
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
};

export const InputField: React.FC<InputFieldProps> = ({ type, placeholder, value, onChange, error }) => (
    <div className="mb-2">
        <input
            type={type}
            className={`form-control ${error ? "is-invalid" : ""}`}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
        {error && <div className="invalid-feedback">{error}</div>}
    </div>
);