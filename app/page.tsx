import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#F7F9FB] text-[#1F2933] p-6">
      <h1 className="text-2xl font-semibold mb-4">Aquarium</h1>
      <Link
        href="/s1"
        className="px-4 py-2 rounded-lg bg-[#3EC6B6] text-white hover:bg-[#35b0a2] transition"
      >
        Open Fish Tank
      </Link>
    </main>
  );
}
