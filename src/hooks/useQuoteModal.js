import { useState, useEffect } from "react";
import { AGENCY } from "../config/agency";

export default function useQuoteModal() {
  const [contactOpen, setContactOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    if (!contactOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setContactOpen(false); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [contactOpen]);

  const openContact = () => { setSent(false); setContactOpen(true); };
  const setModalField = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleModalSubmit = (e) => {
    e.preventDefault();
    const subject = `Project inquiry from ${form.name || "your website"}`;
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    setSent(true);
    window.location.href = `mailto:${AGENCY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return { contactOpen, setContactOpen, sent, form, openContact, setModalField, handleModalSubmit };
}
