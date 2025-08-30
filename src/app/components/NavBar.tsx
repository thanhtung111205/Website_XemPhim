"use client";


import Link from "next/link";


export default function Navbar() {
return (
<header className="w-full border-b bg-white/80 backdrop-blur sticky top-0 z-20">
<div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
<Link href="/" className="font-bold text-lg">🎬 MovieBasic</Link>
<nav className="text-sm text-slate-600">TMDB demo</nav>
</div>
</header>
);
}