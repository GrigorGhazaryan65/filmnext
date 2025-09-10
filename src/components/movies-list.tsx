import { Card, CardProps } from "./card"

interface MoviesListProps{
    movies:CardProps[]
}

export default function MoviesList({movies}:MoviesListProps){
    return <div className="flex flex-wrap justify-center gap-5">
        {movies.map((e) => <Card id={e.id} key={e.id} poster_path={e.poster_path} title={e.title} />)}
    </div>
}