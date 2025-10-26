import React from "react";
import {Winner} from "../types";
import {WinnerItem} from "./Winner";
import {Button} from "./Button";

export const WinnersBlock = ({
    winners,
    onRemoveWinner,
    onNewWinner,
    disableNewWinner,
}: {
    winners: Winner[];
    onRemoveWinner: (id: string) => void;
    onNewWinner: () => void;
    disableNewWinner: boolean;
}) => (
    <div>
        {winners.length === 0 && <p className="text-muted">No winners yet</p>}
        {winners.map((w) => (
            <WinnerItem key={w.id} winner={w} onRemove={onRemoveWinner}/>
        ))}
        <Button text="New Winner" onClick={onNewWinner} className="btn btn-success w-100" disabled={disableNewWinner}/>
        {winners.length >= 3 && <small className="text-muted d-block mt-2">Max 3 winners.</small>}
    </div>
);