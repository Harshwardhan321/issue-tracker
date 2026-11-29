import { useState } from "react";

const EMPTY_FORM = {
    title: "",
    description: "",
    status: "OPEN",
    priority: "MEDIUM",
};

function IssueForm({
                       initialValues = EMPTY_FORM,
                       onSubmit,
                       onCancel,
                       submitLabel = "Save",
                       resetOnSuccess = false,
                   })  {
    const [values, setValues] = useState(initialValues);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;
        setValues((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (!values.title.trim()) {
            setError("Title is required");
            return;
        }

        setSubmitting(true);
        try {
            await onSubmit({ ...values, title: values.title.trim() });
            if (resetOnSuccess) {
                setValues(EMPTY_FORM);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form className="card form" onSubmit={handleSubmit}>
            <label>
                Title
                <input
                    name="title"
                    value={values.title}
                    onChange={handleChange}
                    maxLength={150}
                    placeholder="Short summary of the issue"
                />
            </label>

            <label>
                Description
                <textarea
                    name="description"
                    value={values.description}
                    onChange={handleChange}
                    maxLength={2000}
                    rows={3}
                    placeholder="What happened?"
                />
            </label>

            <div className="form-row">
                <label>
                    Status
                    <select name="status" value={values.status} onChange={handleChange}>
                        <option value="OPEN">Open</option>
                        <option value="IN_PROGRESS">In progress</option>
                        <option value="CLOSED">Closed</option>
                    </select>
                </label>

                <label>
                    Priority
                    <select name="priority" value={values.priority} onChange={handleChange}>
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                    </select>
                </label>
            </div>

            {error && <p className="error">{error}</p>}

            <div className="form-actions">
                <button type="submit" disabled={submitting}>
                    {submitting ? "Saving..." : submitLabel}
                </button>
                {onCancel && (
                    <button type="button" className="secondary-btn" onClick={onCancel} disabled={submitting}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default IssueForm;