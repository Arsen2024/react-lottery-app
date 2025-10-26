import React, {useState, useEffect} from 'react';
import './App.css';
import {Participant, Winner} from "./types";
import {WinnersBlock} from "./components/WinnersBlock";
import {RegistrationForm} from "./components/RegistrationForm";
import ParticipantsTable from "./components/ParticipantsTable";

const genId = () => Math.random().toString(36).slice(2, 9);

function App() {
  const [participants, setParticipants] = useState<Participant[]>(() => {
      const saved = localStorage.getItem("participants");
      return saved ? JSON.parse(saved) : [];
  });
  const [winners, setWinners] = useState<Winner[]>([]);

  useEffect(() => {
      localStorage.setItem("participants", JSON.stringify(participants));
  }, [participants]);

    return (
        <div className="container my-4">
            <header className="mb-4 text-center">
                <h1 className="mb-1">Lottery App</h1>
            </header>

            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card h-100">
                        <div className="card-header">Winners</div>
                        <div className="card-body">
                            <WinnersBlock
                                winners={winners}
                                onRemoveWinner={(id) => setWinners((s) => s.filter((w) => w.id !== id))}
                                onNewWinner={() => {
                                    if (participants.length === 0) return;
                                    const remaining = participants.filter((p) => !winners.find((w) => w.id === p.id));
                                    if (remaining.length === 0) return;
                                    const picked = remaining[Math.floor(Math.random() * remaining.length)];
                                    setWinners((prev) => (prev.length < 3 ? [...prev, picked] : prev));
                                }}
                                disableNewWinner={winners.length >= 3 || participants.length === 0}
                            />
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100">
                        <div className="card-header">Register Participant</div>
                        <div className="card-body">
                            <RegistrationForm
                                participants = {participants}
                                onSave={(p) => setParticipants((prev) => [{ ...p, id: genId() }, ...prev])} />
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100">
                        <div className="card-header">Participants</div>
                        <div className="card-body p-0">
                            <ParticipantsTable
                                participants={participants}
                                onRemove={(id) => setParticipants((s) => s.filter((p) => p.id !== id))}
                                onUpdate={(updated) =>
                                    setParticipants((prev) =>
                                        prev.map((p) => (p.id === updated.id ? updated : p))
                                    )
                                }
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
