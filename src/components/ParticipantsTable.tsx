import React, {useState, useEffect} from "react";
import Modal from "./Modal";
import {Participant} from "../types";
import {Button} from "./Button";
import SearchBar from "./SearchBar";

type Props = {
    participants: Participant[];
    onRemove: (id: string) => void;
    onUpdate: (updated: Participant) => void;
};

export default function ParticipantsTable({ participants, onRemove, onUpdate }: Props) {
    const [editingParticipant, setEditingParticipant] = useState<Participant | null>(null);
    const [deletingParticipant, setDeletingParticipant] = useState<Participant | null>(null);
    const [form, setForm] = useState({ name: "", email: "", phone: "", birthDate: "" });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const [sortField, setSortField] = useState<"name" | "birthDate" | null>(null);
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setEditingParticipant(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [editingParticipant, form]);

    if (participants.length === 0) return <p className="text-muted p-2">No participants yet</p>;

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!form.name) newErrors.name = "Required";
        if (!form.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = "Invalid email";
        if (!form.phone.match(/^\+?\d{10,15}$/)) newErrors.phone = "Invalid phone";
        if (!form.birthDate) newErrors.birthDate = "Required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleEdit = (p: Participant) => {
        setEditingParticipant(p);
        setForm({ name: p.name, email: p.email, phone: p.phone, birthDate: p.birthDate });
    };

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingParticipant) return;
        if (!validate()) return;
        onUpdate({ ...editingParticipant, ...form });
        setEditingParticipant(null);
    };

    const handleDeleteClick = (p: Participant) => {
        setDeletingParticipant(p);
    };

    const confirmDelete = () => {
        if(deletingParticipant){
            onRemove(deletingParticipant.id);
            setDeletingParticipant(null);
        }
    };

    const handleSort = (field: "name" | "birthDate") => {
        if (sortField === field) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortOrder("asc");
        }
    };

    const sortedParticipants = [...participants].sort((a, b) => {
        if (!sortField) return 0;
        const valueA = a[sortField];
        const valueB = b[sortField];

        if (sortField === "birthDate") {
            const dateA = new Date(valueA).getTime();
            const dateB = new Date(valueB).getTime();
            return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
        }

        return sortOrder === "asc"
            ? valueA.localeCompare(valueB)
            : valueB.localeCompare(valueA);
    });

    const filteredParticipants = sortedParticipants.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
    <>
        <SearchBar onSearch={setSearchQuery}/>

        <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
            <table className="table table-striped mb-0">
                <thead className="table-light">
                <tr>
                    <th onClick={() => handleSort("name")} style={{cursor: "pointer"}}>
                        Name{" "}
                        {sortField === "name" && (
                            <i className={`bi ${sortOrder === "asc" ? "bi-sort-alpha-down" : "bi-sort-alpha-up"}`}></i>
                        )}
                    </th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th onClick={() => handleSort("birthDate")} style={{cursor: "pointer"}}>
                        Birth{" "}
                        {sortField === "birthDate" && (
                            <i className={`bi ${sortOrder === "asc" ? "bi-sort-down" : "bi-sort-up"}`}></i>
                        )}
                    </th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {filteredParticipants.map((p) => (
                    <tr key={p.id}>
                        <td>{p.name}</td>
                        <td>{p.email}</td>
                        <td>{p.phone}</td>
                        <td>{p.birthDate}</td>
                        <td>
                            <div className="btn-group btn-group-sm">
                                <button className="btn btn-warning" onClick={() => handleEdit(p)}>Edit</button>
                                <button className="btn btn-danger" onClick={() => handleDeleteClick(p)}>Delete</button>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Modal */}
            <Modal
                title="Edit Participant"
                show={!!editingParticipant}
                onClose={() => setEditingParticipant(null)}
            >
                <form onSubmit={handleUpdate}>
                    <div className="mb-2">
                        <input
                            type="text"
                            className={`form-control ${errors.name ? "is-invalid" : ""}`}
                            placeholder="Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                        <div className="invalid-feedback">{errors.name}</div>
                    </div>
                    <div className="mb-2">
                        <input
                            type="email"
                            className={`form-control ${errors.email ? "is-invalid" : ""}`}
                            placeholder="Email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                        <div className="invalid-feedback">{errors.email}</div>
                    </div>
                    <div className="mb-2">
                        <input
                            type="text"
                            className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                            placeholder="Phone"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                        <div className="invalid-feedback">{errors.phone}</div>
                    </div>
                    <div className="mb-3">
                        <input
                            type="date"
                            className={`form-control ${errors.birthDate ? "is-invalid" : ""}`}
                            value={form.birthDate}
                            onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                        />
                        <div className="invalid-feedback">{errors.birthDate}</div>
                    </div>
                    <div className="d-flex gap-2">
                        <button type="submit" className="btn btn-primary flex-fill">
                            Update
                        </button>
                        <button type="button" className="btn btn-secondary flex-fill" onClick={() => setEditingParticipant(null)}>
                            Cancel
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Modal for deleting */}
            <Modal
                title="Confirm Delete"
                show={!!deletingParticipant}
                onClose={() => setDeletingParticipant(null)}
            >
                <p>
                    Ви дійсно бажаєте видалити учасника "{deletingParticipant?.name}", "{deletingParticipant?.email}"?
                </p>
                <div className="d-flex gap-2 justify-content-end">
                    <button className="btn btn-danger" onClick={confirmDelete}>Так</button>
                    <button className="btn btn-secondary" onClick={() => setDeletingParticipant(null)}>Ні</button>
                </div>
            </Modal>
        </div>
    </>
    );
}