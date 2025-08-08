// import useGenres from "@/hooks/useGenres"


// const GenreList = () => {
//     const {genres} = useGenres();
//   return (
//     <ul>
//         {genres.map(genre => <li key={genre.id} >{genre.name}</li>)}
//     </ul>
//   )
// }

// export default GenreList


//The code above is before using the generic and below,there is generic


import useGenres from "@/hooks/useGenres"


const GenreList = () => {
    const {data} = useGenres();
  return (
    <ul>
        {data.map(genre => <li key={genre.id} >{genre.name}</li>)}
    </ul>
  )
}

export default GenreList
