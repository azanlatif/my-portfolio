"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export default function Contact() {
  const [status, set] = useState("");
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    set("Sending…");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      set(data.message);
      if (res.ok) form.reset();
    } catch {
      set("Connection failed. Please try again.");
    }
  }
  return (
    <form onSubmit={send}>
      <label>
        Name
        <input name="name" required maxLength={80} />
      </label>
      <label>
        Email
        <input type="email" name="email" required maxLength={254} />
      </label>
      <label>
        Message
        <textarea name="message" required maxLength={2000} rows={4} />
      </label>
      <button className="button" disabled={status === "Sending…"}>
        Send message <ArrowUpRight />
      </button>
      <div role="status">{status}</div>
    </form>
  );
}
