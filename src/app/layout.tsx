import "./globals.css";
import type { Metadata } from "next";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";


export const metadata: Metadata = {
title: "Movie Basic",
description: "Website xem phim cơ bản bằng Next.js + shadcnUI",
};


export default function RootLayout({
children,
}: {
children: React.ReactNode;
}) {
return (
<html lang="vi">
<body className="min-h-dvh bg-slate-50 text-slate-900">
<header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
<div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
<Link href="/" className="font-bold tracking-tight text-xl">🎬 MovieBasic</Link>
<NavigationMenu>
<NavigationMenuList>
<NavigationMenuItem>
<Link href="/" className="px-3 py-2 text-sm">Trang chủ</Link>
</NavigationMenuItem>
</NavigationMenuList>
</NavigationMenu>
</div>
</header>


<main className="mx-auto max-w-5xl px-4 py-6">{children}</main>


<Separator />
<footer className="py-6 text-center text-xs text-slate-500">
© {new Date().getFullYear()} MovieBasic. Demo với shadcn/UI.
</footer>
</body>
</html>
);
}