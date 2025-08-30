import { Movie } from "../types/movies";


const API = "https://api.themoviedb.org/3";
const KEY = process.env.TMDB_API_KEY;


if (!KEY) {
// Helpful during dev if env not set — allow compile but will throw at runtime
// eslint-disable-next-line no-console
console.warn("TMDB_API_KEY not found in environment. Please set .env.local");
}


export async function getMovies(query: string): Promise<{ results: Movie[] }> {
const url = `${API}/search/movie?query=${encodeURIComponent(query)}&api_key=${KEY}&language=vi-VN`;
const res = await fetch(url, { next: { revalidate: 3600 } });
if (!res.ok) throw new Error(`TMDB search failed: ${res.status}`);
return res.json();
}


export async function getPopular(): Promise<{ results: Movie[] }> {
const url = `${API}/movie/popular?api_key=${KEY}&language=vi-VN`;
const res = await fetch(url, { next: { revalidate: 3600 } });
if (!res.ok) throw new Error(`TMDB popular failed: ${res.status}`);
return res.json();
}


export async function getMovieById(id: string): Promise<Movie> {
const url = `${API}/movie/${id}?api_key=${KEY}&language=vi-VN&append_to_response=videos`;
const res = await fetch(url);
if (!res.ok) throw new Error(`TMDB movie detail failed: ${res.status}`);
return res.json();
}