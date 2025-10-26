import React, {useState} from "react";
import {Participant} from "../types";
import {InputField} from "./InputField";
import {Button} from "./Button";

type RegistrationFormProps = {
    onSave: (p: Omit<Participant, "id">) => void;
    participants: Participant[];
};

export const RegistrationForm = ({onSave, participants}: RegistrationFormProps) => {
    const initial = { name: "", email: "", phone: "", birthDate: "" };
    const [form, setForm] = useState(initial);
    const [errors, setErrors] = useState<Partial<typeof initial>>({});

    const onChange = (k: keyof typeof initial, v: string) => setForm((s) => ({ ...s, [k]: v }));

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
        if(participants.some(p => p.email.toLowerCase() === form.email.toLowerCase())) {
            setErrors(prev => ({...prev, email: "Цей e-mail вже використовується"}));
            return;
        }
        onSave(form);
        setForm(initial);
        setErrors({});
    };

    return (
        <form onSubmit={handleSubmit}>
            <InputField type="text" placeholder="Name" value={form.name} onChange={(v) => onChange("name", v)} error={errors.name} />
            <InputField type="text" placeholder="Email" value={form.email} onChange={(v) => onChange("email", v)} error={errors.email} />
            <InputField type="text" placeholder="Phone" value={form.phone} onChange={(v) => onChange("phone", v)} error={errors.phone} />
            <InputField type="date" value={form.birthDate} onChange={(v) => onChange("birthDate", v)} error={errors.birthDate} />
            <div className="d-flex gap-2">
                <Button type="submit" text="Save" className="btn btn-primary flex-fill" />
                <Button type="button" text="Reset" className="btn btn-secondary flex-fill" onClick={() => { setForm(initial); setErrors({}); }} />
            </div>
        </form>
    );
};