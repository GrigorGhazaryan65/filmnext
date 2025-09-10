'use client'

import { useEffect, useState } from "react"

interface GenreBtnProps{
    name:string, 
    id:number
}
interface GenresProps{
    genreChoose:(e:number)=>void
}

export default function GenreBtns({genreChoose}:GenresProps){
    const [geners, setGeners] = useState([])


    useEffect(() =>{
    fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${process.env.NEXT_PUBLIC_API_KEY}`)
        .then(res=> res.json())
        .then(res => setGeners(res.genres))
    }, [])
    return <div className="flex flex-wrap g-5 justify-center p-5">

        {geners.map((e:GenreBtnProps) => <button onClick={()=>genreChoose(e.id)} key={e.id} className="p-3 rounded-2xl cursor-pointer bg-amber-300 text-amber-50">{e.name}</button>)}
    </div>
}