'use client'

import Footer from "@/components/footer";
import GenreBtns from "../components/genres-buttons";
import MoviesList from "../components/movies-list";
import { useEffect, useState } from "react";

export default function Home() {
  const [movies, setMovies] = useState([])
  const[searchValue, setSearchValue] = useState("")
  const [selectedGenres, setSelectedGenres] = useState<number[]>([])
  console.log(process.env.NEXT_PUBLIC_API_KEY)

  

  useEffect(() =>{
    fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${process.env.NEXT_PUBLIC_API_KEY}&with_genres=${selectedGenres}`)
    .then(res =>  res.json())
    .then(res => setMovies(res.results))
    .catch(err => console.error(err));

    
  }, [selectedGenres])

    useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${process.env.NEXT_PUBLIC_API_KEY}&query=${searchValue}`
    )
      .then((res) => res.json())
      .then((res) => setMovies(res.results))
      .catch((err) => console.error(err));

      if(!searchValue){
        fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_API_KEY}`)
      .then(res => res.json())
      .then(res => setMovies(res.results))
      .catch(err => console.error(err));

    }
  }, [searchValue]);


  return (
    <div className=" bg-gray-600">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-950 ml-[44%]">Movie Search</h1>
      
        <div className="mb-6">
            <input
            type="search" 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search movies..."
            className=" p-4 pl-16 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 ml-[41.5%]"
          />
        </div>

        <div className="mb-6">
          <GenreBtns 
            genreChoose={(e: number) => {
              if (selectedGenres.includes(e)) {
                setSelectedGenres(selectedGenres.filter(g => g !== e))
              } else {
                setSelectedGenres([...selectedGenres, e])
              }
            }}
          />
        </div>

        <div>
          <MoviesList movies={movies} />
        </div>
        <div>
        </div>
      </div>
      <Footer />
    </div>
  );
}









// 'use client'

// import GenreBtns from "../components/genres-buttons";
// import MoviesList from "../components/movies-list";
// import { useEffect, useState } from "react";

// export default function Home() {
//   const [movies, setMovies] = useState([])
//   const [searchValue, setSearchValue] = useState("")
//   const [selectedGenres, setSelectedGenres] = useState<number[]>([])

//   useEffect(() => {
//     fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${process.env.NEXT_PUBLIC_API_KEY}&with_genres=${selectedGenres}`)
//       .then(res => res.json())
//       .then(res => setMovies(res.results))
//       .catch(err => console.error(err));
//   }, [selectedGenres])

//   useEffect(() => {
//     fetch(
//       `https://api.themoviedb.org/3/search/movie?api_key=${process.env.NEXT_PUBLIC_API_KEY}&query=${searchValue}`
//     )
//       .then((res) => res.json())
//       .then((res) => setMovies(res.results))
//       .catch((err) => console.error(err));

//     if (!searchValue) {
//       fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_API_KEY}`)
//         .then(res => res.json())
//         .then(res => setMovies(res.results))
//         .catch(err => console.error(err));
//     }
//   }, [searchValue]);

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-3xl font-bold mb-6 text-gray-800">Movie Explorer</h1>
        
//         <div className="mb-6">
//           <input
//             type="search"
//             value={searchValue}
//             onChange={(e) => setSearchValue(e.target.value)}
//             placeholder="Search movies..."
//             className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//         </div>

//         <div className="mb-6">
//           <h2 className="text-lg font-semibold mb-3 text-gray-700">Filter by Genre</h2>
//           <GenreBtns 
//             genreChoose={(e: number) => {
//               if (selectedGenres.includes(e)) {
//                 setSelectedGenres(selectedGenres.filter(g => g !== e))
//               } else {
//                 setSelectedGenres([...selectedGenres, e])
//               }
//             }}
//           />
//         </div>

//         <div>
//           <h2 className="text-lg font-semibold mb-3 text-gray-700">
//             {searchValue ? `Search Results for "${searchValue}"` : "Popular Movies"}
//           </h2>
//           <MoviesList movies={movies} />
//         </div>
//       </div>
//     </div>
//   );
// }