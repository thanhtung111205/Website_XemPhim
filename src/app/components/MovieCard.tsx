"use client";


import Image from "next/image";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Movie } from "@/types/movies";


export default function MovieCard({ movie }: { movie: Movie }) {
return (
<Link href={`/movie/${movie.id}`} className="block">
<Card className="overflow-hidden transition hover:shadow-lg">
<div className="relative aspect-[2/3] w-full bg-gray-100">
{movie.poster_path ? (
<Image
src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
alt={movie.title}
fill
className="object-cover"
/>
) : (
<div className="w-full h-full flex items-center justify-center text-sm text-slate-500">No Image</div>
)}
</div>
<CardHeader>
<CardTitle className="text-base truncate">{movie.title}</CardTitle>
</CardHeader>
<CardContent>
<p className="text-sm text-muted-foreground">{movie.release_date?.slice(0, 4) ?? "—"}</p>
</CardContent>
</Card>
</Link>
);
}