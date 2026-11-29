"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function DeskLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/desk/session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const payload = await response.json().catch(() => ({}));
    setPending(false);
    if (!response.ok) {
      setError(payload.error || "That password is wrong.");
      return;
    }
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-5 pt-28 pb-20">
      <form onSubmit={onSubmit} className="grid w-full gap-4 rounded-2xl border border-black/10 bg-white p-6">
        <p className="text-[12px] font-medium tracking-[0.16em] text-[#8a7040] uppercase">Overseers desk</p>
        <h1 className="text-3xl font-medium tracking-tight">Sign in</h1>
        <p className="text-sm leading-relaxed text-neutral-600">Enquiries and the words on the site are kept here.</p>
        <label className="grid gap-1.5 text-[13px] font-medium" htmlFor="desk-password">
          Password
          <input
            id="desk-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="min-h-11 rounded-lg border border-black/20 px-3 text-sm font-normal outline-none focus:border-black"
          />
        </label>
        {error ? <p className="text-sm text-[#9d2c2c]">{error}</p> : null}
        <button type="submit" disabled={pending} className="min-h-11 rounded-full bg-black px-5 text-sm font-semibold text-white">
          {pending ? "Checking…" : "Open the desk"}
        </button>
      </form>
    </div>
  );
}
