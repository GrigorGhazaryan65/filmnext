import Link from "next/link";

export interface CardProps{
    id:number,
    title:string,
    poster_path: string
}
export const img_url = "https://image.tmdb.org/t/p/w500";
export const img_url_original = "https://image.tmdb.org/t/p/original"

export function Card({poster_path, title, id}:CardProps){
    return <div className="w-70 p-5 rounded-2xl">
        <img src={img_url+poster_path} alt="" />
        <h3><Link className="text-black text-[20px]" href={id.toString()}>{title}</Link></h3>
    </div>
}