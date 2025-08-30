import MovieCard from "@/app/components/MovieCard";
import { getPopular, getMovies } from "@/lib/movies";
import { Movie } from "@/types/movies";


export default async function HomePage() {
// Popular + some targeted searches
const popular = await getPopular();
const spider = await getMovies("spider man");
const iron = await getMovies("iron man");
const demon = await getMovies("demon slayer");


const list: Movie[] = [
...popular.results.slice(0, 8),
...spider.results.slice(0, 4),
...iron.results.slice(0, 4),
...demon.results.slice(0, 4),
];


// Deduplicate by id
const map = new Map();
for (const m of list) map.set(m.id, m);
const movies = Array.from(map.values()) as Movie[];


return (
<section>
<h1 className="text-3xl font-bold mb-6">MovieBasic (TMDB)</h1>
<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
{movies.map((movie) => (
<MovieCard key={movie.id} movie={movie} />
))}
</div>
</section>
);
}