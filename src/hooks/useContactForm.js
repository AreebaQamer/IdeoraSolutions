import { useState, useRef } from "react";
import { AGENCY } from "../config/agency";

export default function useContactForm() {
  const [contactForm, setContactForm] = useState({ firstName: "", lastName: "", email: "", phone: "", need: "", budget: "", message: "" });
  const contactFormRef = useRef(null);
  const setField = (field) => (e) => setContactForm((p) => ({ ...p, [field]: e.target.value }));

  const buildMessage = () => {
    const lines = [];
    const fullName = [contactForm.firstName, contactForm.lastName].filter(Boolean).join(" ");
    lines.push(`Hi ${AGENCY.name}, I'm ${fullName || "reaching out from your website"}.`);
    if (contactForm.need) lines.push(`What I need: ${contactForm.need}`);
    if (contactForm.budget) lines.push(`Budget: ${contactForm.budget}`);
    if (contactForm.message) lines.push("", contactForm.message);
    const reach = [contactForm.email, contactForm.phone].filter(Boolean).join(" / ");
    if (reach) lines.push("", `Reach me at: ${reach}`);
    return lines.join("\n");
  };

  const sendViaWhatsApp = () => {
    if (contactFormRef.current && !contactFormRef.current.reportValidity()) return;
    window.open(`https://wa.me/${AGENCY.whatsapp}?text=${encodeURIComponent(buildMessage())}`, "_blank", "noopener,noreferrer");
  };

  const sendViaEmail = () => {
    if (contactFormRef.current && !contactFormRef.current.reportValidity()) return;
    const subject = `Project inquiry from ${contactForm.firstName || "your website"}`;
    window.location.href = `mailto:${AGENCY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
  };

  return { contactForm, contactFormRef, setField, sendViaWhatsApp, sendViaEmail };
}
