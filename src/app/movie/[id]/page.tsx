import Image from "next/image";

type Video = {
  key: string;
  site: string;
  type: string;
};

type MovieDetail = {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  videos?: {
    results: Video[];
  };
};

export default async function MovieDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const movie: MovieDetail = await getMovieDetail(params.id);

  // gán type cho v
  const trailer = movie.videos?.results.find(
    (v: Video) => v.type === "Trailer" && v.site === "YouTube"
  );

  return (
    <div className="p-6">
      <div className="flex gap-6">
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          width={300}
          height={450}
          className="rounded-xl"
        />
        <div>
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-muted-foreground mt-2">{movie.overview}</p>
          {trailer && (
            <div className="mt-4">
              <iframe
                width="560"
                height="315"
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title="Trailer"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

async function getMovieDetail(id: string): Promise<MovieDetail> {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.TMDB_API_KEY}&append_to_response=videos`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error("Failed to fetch movie detail");
  return res.json();
}
