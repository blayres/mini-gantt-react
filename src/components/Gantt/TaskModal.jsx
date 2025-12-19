import { useState, useEffect } from "react";
import styles from "./TaskModal.module.css";

export default function TaskModal({ task, onClose, onSave, onDelete }) {
    const [form, setForm] = useState(task);

    useEffect(() => {
        setForm(task);
    }, [task]);

    if (!task) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (new Date(form.start) >= new Date(form.end)) return;
        onSave(form);
    };

    const handleDelete = () => {
        const confirmed = window.confirm(
            "Êtes-vous sûr de vouloir supprimer cette tâche ?"
        );

        if (!confirmed) return;

        onDelete(task.id);
        onClose();
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
            >
                <h2>Détails</h2>

                <label>
                    Nom
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Description
                    <textarea
                        name="details"
                        value={form.details || ""}
                        onChange={handleChange}
                    />
                </label>

                <div className={styles.row}>
                    <label>
                        Date de début
                        <input
                            type="date"
                            name="start"
                            value={form.start}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Date de fin
                        <input
                            type="date"
                            name="end"
                            value={form.end}
                            onChange={handleChange}
                        />
                    </label>
                </div>

                <div className={styles.actions}>
                    <button onClick={onClose}>Annuler</button>
                    <button
                        className={styles.danger}
                        onClick={handleDelete}
                    >
                        Supprimer
                    </button>

                    <button onClick={handleSave}>
                        Enregistrer
                    </button>
                </div>
            </div>
        </div>
    );
}

