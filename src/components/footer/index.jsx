import "./footer.scss";
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Footer() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", text: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const hasPlaceholders =
      serviceId === "your_service_id" ||
      templateId === "your_template_id" ||
      publicKey === "your_public_key";

    if (!serviceId || !templateId || !publicKey || hasPlaceholders) {
      setStatus({
        type: "error",
        text: "EmailJS sozlamalari kiritilmagan. .env ichiga haqiqiy SERVICE_ID, TEMPLATE_ID va PUBLIC_KEY yozing.",
      });
      return;
    }

    setSending(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: `${formData.firstName} ${formData.lastName}`.trim(),
          from_email: formData.email,
          message: formData.message,
        },
        publicKey
      );

      setStatus({ type: "success", text: "Xabaringiz muvaffaqiyatli yuborildi." });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
      });
    } catch (error) {
      const errorText =
        error?.text ||
        error?.message ||
        "Noma'lum xato. EmailJS Service/Template/Public key va template fieldlarini tekshiring.";
      // Keep raw diagnostics in the console for quick troubleshooting.
      console.error("EmailJS send failed:", {
        status: error?.status,
        text: error?.text,
        message: error?.message,
      });
      setStatus({
        type: "error",
        text: `Xabar yuborilmadi: ${errorText}`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <footer className="footer">
      <form className="container" id="contact-form" onSubmit={handleSubmit}>
        <div className="footer__email">
          <input
            type="text"
            name="firstName"
            placeholder="Ism"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Familiya"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Sizning elektron manzilingiz"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={sending}>
            {sending ? "Yuborilmoqda..." : "Xabaringizni yuboring"}
          </button>
          {status.text ? (
            <p className={`footer__status footer__status--${status.type}`}>{status.text}</p>
          ) : null}
        </div>
        <textarea
          className="footer__coment"
          name="message"
          rows="6"
          placeholder="Xabaringiz"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
      </form>
    </footer>
  );
}

export default Footer;
