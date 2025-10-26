import React from "react";

type SearchBarProps = {
    onSearch: (query: string) => void;
};

export default function SearchBar({ onSearch}: SearchBarProps) {
    return (
        <div className="mb-3">
            <input
                type="text"
                className="form-control"
                placeholder="Пошук учасника за іменем..."
                onChange={(e) => onSearch(e.target.value)}
            />
        </div>
    );
}