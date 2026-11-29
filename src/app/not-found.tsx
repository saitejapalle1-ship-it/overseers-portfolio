import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 pt-40 pb-24">
      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--violet)]">404</p>
      <h1 className="mt-3 text-5xl font-medium tracking-tight">This page is not in the Vault.</h1>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-black px-5 text-sm text-white">Back home</Link>
    </div>
  );
}
