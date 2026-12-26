"use client";

import React, { useState, useCallback } from "react";
import TurnstileWidget from "@/components/TurnstileWidget";

interface SidebarContactFormProps {
  variant?: "orange" | "white";
  subject?: string;
}

/**
 * Reusable sidebar contact form protected by Cloudflare Turnstile.
 */
export default function SidebarContactForm({
  variant = "orange",
  subject = "Blog Sidebar Inquiry",
}: SidebarContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken("");
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) {
      setStatus({
        type: "error",
        text: "Please complete the security verification before submitting.",
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          subject,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({
          type: "success",
          text: data.message || "Thank you! We will get back to you soon.",
        });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus({
          type: "error",
          text: data.error || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please check your connection and try again.",
      });
    } finally {
      setLoading(false);
      setTurnstileToken("");
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  const isOrange = variant === "orange";
  const inputClass = isOrange
    ? "w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9900]/50 focus:border-[#ff9900] transition-all placeholder:text-black text-black disabled:opacity-60"
    : "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9900]/50 focus:border-[#ff9900] transition-all placeholder:text-gray-500 text-black disabled:opacity-60";

  const buttonClass = isOrange
    ? "w-full bg-black text-white font-bold py-4 rounded-lg hover:bg-white hover:text-black transition-colors uppercase tracking-wide mt-2 cursor-pointer disabled:opacity-60"
    : "w-full bg-[#ff9900] text-black font-bold py-4 rounded-lg hover:bg-black hover:text-white transition-colors uppercase tracking-wide mt-2 cursor-pointer disabled:opacity-60";

  return (
    <div
      className={`${
        isOrange ? "bg-[#FA7E09]" : "bg-white"
      } p-8 rounded-xl shadow-sm border border-gray-100 lg:sticky top-32`}
    >
      <h2
        className={`text-2xl font-bold mb-6 ${
          isOrange ? "text-white" : "text-black"
        }`}
        style={{ fontFamily: '"Playfair Display", sans-serif' }}
      >
        Contact Us
      </h2>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`mb-4 rounded-lg px-4 py-3 text-sm font-semibold ${
            status.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {status.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <div>
            <label htmlFor="sidebar-name" className="sr-only">Your Name</label>
            <input
              id="sidebar-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={inputClass}
              disabled={loading}
              required
            />
          </div>
          <div>
            <label htmlFor="sidebar-email" className="sr-only">Email Address</label>
            <input
              id="sidebar-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={inputClass}
              disabled={loading}
              required
            />
          </div>
          <div>
            <label htmlFor="sidebar-phone" className="sr-only">Phone Number</label>
            <input
              id="sidebar-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className={inputClass}
              disabled={loading}
              required
            />
          </div>
          <div>
            <label htmlFor="sidebar-message" className="sr-only">Message</label>
            <textarea
              id="sidebar-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Type your message here..."
              rows={5}
              className={`${inputClass} resize-none`}
              disabled={loading}
              required
            />
          </div>
        </div>

        <TurnstileWidget
          onVerify={handleTurnstileVerify}
          onExpire={handleTurnstileExpire}
          onError={handleTurnstileExpire}
          resetKey={turnstileResetKey}
          size="compact"
        />

        <button type="submit" disabled={loading} className={buttonClass}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
