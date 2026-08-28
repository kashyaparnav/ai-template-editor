import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f4f4]">
      <div className="w-full max-w-md rounded-2xl border border-[#e5e5e5] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff5630] text-lg font-bold text-white">
          AI
        </div>

        <h1 className="text-2xl font-bold text-[#222]">
          AI Template Editor
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#777]">
          Build, edit and safely review
          AI-assisted template changes.
        </p>

        <Link
          href="/editor"
          className="mt-6 inline-flex rounded-lg bg-[#ff5630] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e94d2b]"
        >
          Open Editor
        </Link>
      </div>
    </main>
  );
}
