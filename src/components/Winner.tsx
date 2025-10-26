import React from "react";
import {Winner} from "../types";

export const WinnerItem = ({ winner, onRemove }: { winner: Winner; onRemove: (id: string) => void }) => (
    <div className="d-flex justify-content-between align-items-center border p-2 mb-2 rounded">
        <div>
            <div className="fw-bold">{winner.name}</div>
            <div className="text-muted small">{winner.email}</div>
        </div>
        <button className="btn btn-sm btn-danger" onClick={() => onRemove(winner.id)}>Remove</button>
    </div>
);