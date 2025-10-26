import React from "react";

type ButtonProps = {
    text: string;
    onClick?: () => void;
    type?: "button" | "submit";
    className?: string;
    disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ text, onClick, type = "button", className = "btn btn-primary", disabled }) => (
    <button type={type} className={className} onClick={onClick} disabled={disabled}>
        {text}
    </button>
);