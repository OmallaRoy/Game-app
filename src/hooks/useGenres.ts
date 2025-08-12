// import apiClient from "@/Services/api-client";
// import { CanceledError } from "axios";
// import { useEffect, useState } from "react"

// interface Genre {
//     id:number;
//     name:string;
// }

// interface FetchGenresResponse{
//     count:number;
//     results:Genre[]
// }

// const useGenres = () =>{
// const [genres,setGenres] = useState<Genre[]>([])
//     const [error,setError] = useState('')
//     const [isLoading,setLoading] = useState(false)

    
//         useEffect(
//             () => {
//                 const controller = new AbortController();
                
//                 setLoading

//                 apiClient.get<FetchGenresResponse>('/genres',{signal:controller.signal})
//                   .then(res => {setGenres(res.data.results);
//                     setLoading(false)})
//                   .catch((err) => {
//                     if (err instanceof CanceledError) return;
//                     setError(err.message)
//                     setLoading(false)
//                 })

//             return () => controller.abort()      
          
//             },[]
//         )
//  return {genres,error,isLoading}
// }

// export default useGenres


// Code above doesnt have the generic types while the code below has 


// import useData from "./useData";    //replaced 
import genres from "@/Data/genres";

export interface Genre {
    id:number;
    name:string;
    image_background:string
}



// const useGenres = () => useData<Genre>('/genres')

//Replaced the above line of code with the code below since later on 
const useGenres = () => ({data:genres,isLoading:false,error:null})

export default useGenres