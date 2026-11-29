"use client";

import { FormEvent, useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Use a full email address.");
      return;
    }
    if (!agreed) {
      setError("Agree to the privacy note to subscribe.");
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return <p className="text-sm" role="status">You’re on the list in this browser. No mail is sent from this demo.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3" noValidate>
      <label className="text-sm font-medium" htmlFor="news-email">Subscribe to the Overseers newsletter</label>
      <input
        id="news-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@studio.com"
        className="min-h-12 rounded-full border border-black/10 bg-white px-4"
      />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
        I agree to the privacy note
      </label>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <button type="submit" className="min-h-11 w-fit rounded-full bg-black px-5 text-sm font-semibold text-white">
        Get updates
      </button>
    </form>
  );
}
