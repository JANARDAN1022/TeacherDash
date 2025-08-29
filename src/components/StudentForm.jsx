import React, { useEffect, useState, useCallback, useRef } from "react";
import useApi from "../hooks/useApi";
import { useNavigate, useParams } from "react-router-dom";
import LoadingSpinner from "./LoadingSpinner";
import { ArrowLeft } from "lucide-react";

const subjects = ["Math", "Science", "English", "History"];

export default function StudentForm() {
  const { id } = useParams();
  const { request, loading, error } = useApi();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Math",
    grade: 0,
    created_at: "",
  });
  const [errors, setErrors] = useState(null);
  const nav = useNavigate();
  const isMountedRef = useRef(true);
  const isLoadingRef = useRef(false);

  const load = useCallback(async () => {
    if (!id) return;

    try {
      const data = await request("get", `/students/${id}`);
      if (isMountedRef.current && data) {
        setForm({
          name: data.name || "",
          email: data.email || "",
          subject: data.subject || "Math",
          grade: data.grade || 0,
          created_at: data.created_at || "",
        });
      }
    } catch (_) {
      // Error handled by useApi
    }
  }, [request, id]);

  useEffect(() => {
    load();

    // Cleanup function
    return () => {
      isMountedRef.current = false;
    };
  }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    setErrors(null);
    // client-side basic validation
    if (!form.name || form.name.length < 2)
      return setErrors("Name min 2 chars");
    if (!form.email || !form.email.includes("@"))
      return setErrors("Valid email required");
    if (!subjects.includes(form.subject)) return setErrors("Invalid subject");
    if (Number(form.grade) < 0 || Number(form.grade) > 100)
      return setErrors("Grade 0-100");
    try {
      if (id) await request("put", `/students/${id}`, form);
      else await request("post", "/students", form);
      nav("/");
    } catch (err) {
      setErrors(
        err.response?.data?.error ||
          JSON.stringify(err.response?.data) ||
          "Save failed"
      );
    }
  };

  return (
    <div className="container">
      <div className="form-header">
        <h2>{id ? "Edit Student" : "Add New Student"}</h2>
        <p>
          {id
            ? "Update student information"
            : "Enter student details to add to your class"}
        </p>
      </div>

      <form
        onSubmit={submit}
        className={`student-form ${loading ? "loading" : ""}`}
      >
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter student's full name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Enter student's email"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="subject">Subject *</label>
            <select
              id="subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
            >
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="grade">Grade *</label>
            <input
              id="grade"
              type="number"
              min="0"
              max="100"
              value={form.grade}
              onChange={(e) =>
                setForm({ ...form, grade: Number(e.target.value) })
              }
              placeholder="0-100"
              required
            />
          </div>

          {id && form.created_at && (
            <div className="form-field">
              <label htmlFor="created_at">Created At</label>
              <input
                id="created_at"
                type="text"
                value={new Date(form.created_at).toLocaleString()}
                disabled
                className="form-field-disabled"
              />
            </div>
          )}
        </div>

        {errors && <div className="error-message">{errors}</div>}

        <div className="form-actions">
          <button
            type="button"
            onClick={() => nav("/")}
            className="btn btn-secondary"
          >
            Back to Students
          </button>
          <button
            type="submit"
            className={`btn btn-primary ${loading ? "loading" : ""}`}
          >
            {loading ? "Saving..." : id ? "Update Student" : "Add Student"}
          </button>
        </div>
      </form>
    </div>
  );
}
