import { img_url_original } from "@/components/card";
import Footer from "@/components/footer";

interface Props {
  params: { id: string };
}

interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
}

export default async function Page({ params }: Props) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${params.id}?api_key=${process.env.NEXT_PUBLIC_API_KEY}&language=en-US`
  );
  const data: MovieDetails = await res.json();

  return (
    <div className="flex items-center justify-center p-4 mt-[110px] text-gray-950">
      <div className="max-w-2xl w-full text-center flex gap-6">        

        <div>
        <h1 className="text-3xl mb-4">{data.title}</h1>
            <div className="flex justify-center mb-6">
            <img src={`${img_url_original}${data.poster_path}`} alt={data.title} className=" w-full" />
        </div>
        </div>


      <div className="mt-[130px]">

            <div className="mb-6">
                <h2 className="text-xl font-bold mb-2">Overview</h2>
                <p className="text-gray-700">{data.overview}</p>
            </div>
      </div>

      </div>
      
    </div>
  );
}