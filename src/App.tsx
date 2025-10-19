import React, {useState} from 'react';
import './App.css';

export type Participant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
};

export type Winner = Participant;

const genId = () => Math.random().toString(36).slice(2, 9);


function App() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [winners, setWinners] = useState<Winner[]>([]);

  return (
    <div className="container my-4">
      <header className="mb-4 text-center">
        <h1 className="mb-1">Lottery App</h1>
      </header>

      <div className="row g-4">
        {/* Winners block */}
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
        {/* Registration form */}
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-header">Register Participant</div>
            <div className="card-body">
              <RegistrationForm
                  onSave={(p) => setParticipants((prev) => [{...p, id: genId()}, ...prev])}
              />
            </div>
          </div>
        </div>
        {/* Participants table */}
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-header">Participants</div>
            <div className="card-body p-0">
              <ParticipantsTable
                  participants={participants}
                  onRemove={(id) => setParticipants((s) => s.filter((p) => p.id !== id))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WinnersBlock(props: {
  winners: Winner[];
  onRemoveWinner: (id: string) => void;
  onNewWinner: () => void;
  disableNewWinner: boolean;
}) {
  const { winners, onRemoveWinner, onNewWinner, disableNewWinner } = props;

  return (
      <div>
        {winners.length === 0 && <p className="text-muted">No winners yet</p>}
        {winners.map((w) => (
            <div key={w.id} className="d-flex justify-content-between align-items-center border p-2 mb-2 rounded">
              <div>
                <div className="fw-bold">{w.name}</div>
                <div className="text-muted small">{w.email}</div>
              </div>
              <button className="btn btn-sm btn-danger" onClick={() => onRemoveWinner(w.id)}>Remove</button>
            </div>
        ))}
        <button
            className="btn btn-success w-100"
            onClick={onNewWinner}
            disabled={disableNewWinner}
        >
          New Winner
        </button>
        {winners.length >= 3 && (<small className="text-muted d-block mt-2">Max 3 winners.</small>)}
      </div>
  );
}

function RegistrationForm(props: {onSave: (p: Omit<Participant, "id">) => void}) {
  const { onSave } = props;
  const initial = { name: "", email: "", phone: "", birthDate: "" };
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Partial<typeof initial>>({});

  const onChange = (k: keyof typeof initial, v: string)=> setForm((s) => ({...s, [k]: v}));

  const validate = () => {
    const newErrors: Partial<typeof initial> = {};
    if (!form.name) newErrors.name = "Required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = "Invalid email";
    if (!form.phone.match(/^\+?\d{10,15}$/)) newErrors.phone = "Invalid phone";
    if (!form.birthDate) newErrors.birthDate = "Required";
    else if (new Date(form.birthDate) > new Date()) newErrors.birthDate = "Cannot be in future";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
    setForm(initial);
    setErrors({});
  };

  return (
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              placeholder="Name"
              value={form.name}
              onChange={(e) => onChange("name", e.target.value)}
          />
          <div className="invalid-feedback">{errors.name}</div>
        </div>
        <div className="mb-2">
          <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="Email"
              value={form.email}
              onChange={(e) => onChange("email", e.target.value)}
          />
          <div className="invalid-feedback">{errors.email}</div>
        </div>
        <div className="mb-2">
          <input
              type="text"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => onChange("phone", e.target.value)}
          />
          <div className="invalid-feedback">{errors.phone}</div>
        </div>
        <div className="mb-3">
          <input
              type="date"
              className={`form-control ${errors.birthDate ? "is-invalid" : ""}`}
              value={form.birthDate}
              onChange={(e) => onChange("birthDate", e.target.value)}
          />
          <div className="invalid-feedback">{errors.birthDate}</div>
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary flex-fill">Save</button>
          <button type="button" className="btn btn-secondary flex-fill" onClick={() => { setForm(initial); setErrors({}); }}>Reset</button>
        </div>
      </form>
  );
}

function ParticipantsTable(props: {participants: Participant[]; onRemove: (id: string) => void}) {
  const { participants, onRemove } = props;

  if (participants.length === 0) return <p className="text-muted p-2">No participants yet</p>;

  return (
      <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
        <table className="table table-striped mb-0">
          <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Birth</th>
            <th></th>
          </tr>
          </thead>
          <tbody>
          {participants.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.phone}</td>
                <td>{p.birthDate}</td>
                <td>
                  <button className="btn btn-sm btn-danger" onClick={() => onRemove(p.id)}>Delete</button>
                </td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
  );
}

export default App;
