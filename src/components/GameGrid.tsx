
// import useGames from "@/hooks/useGames";
// import { SimpleGrid, Text } from "@chakra-ui/react";
// import GameCard from "./GameCard";
// import GameCardSkeleton from "./GameCardSkeleton";
// import GameCardContainer from "./GameCardContainer";



// const GameGrid = () => {
//     const {games,error,isLoading} = useGames()
//     const skeletons = [1,2,3,4,5,6]
   
//   return (
//     <div>
        
//         {error && <Text>{error}</Text>}
//     <SimpleGrid columns={{sm:1,md:2,lg:3,xl:5}} padding='10px' spacing={10}>
//       {isLoading && skeletons.map(skeleton => <GameCardContainer><GameCardSkeleton key={skeleton}/></GameCardContainer>)}
//         {games.map((game)=><GameCardContainer><GameCard key={game.id} game={game} /></GameCardContainer> )}
//     </SimpleGrid>
//     </div>
//   )
// }

// export default GameGrid


//The code above is before using the generic and below,there is generic



// import useGames, { type Platform } from "@/hooks/useGames";
import useGames from "@/hooks/useGames";
import { SimpleGrid, Text } from "@chakra-ui/react";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import GameCardContainer from "./GameCardContainer";

// import type { Genre } from "@/hooks/useGenres";

import type { GameQuery } from "@/App";

interface Props{
  gameQuery:GameQuery
  // selectedGenre:Genre | null
  // selectedPlatform:Platform | null
}


// const GameGrid = ({selectedGenre,selectedPlatform}:Props) => {
const GameGrid = ({gameQuery}:Props) => {
    // const {data,error,isLoading} = useGames(selectedGenre,selectedPlatform)
    const {data,error,isLoading} = useGames(gameQuery)
    const skeletons = [1,2,3,4,5,6]
   
  return (
    <div>
        
        {error && <Text>{error}</Text>}
    <SimpleGrid columns={{sm:1,md:2,lg:3,xl:4}} padding='10px' spacing={6}>
      {isLoading && skeletons.map(skeleton => 
      <GameCardContainer key={skeleton}>
        <GameCardSkeleton/>
      </GameCardContainer>)}
        {data.map((game)=>
        <GameCardContainer key={game.id}>
          <GameCard  game={game} />
          </GameCardContainer> )}
    </SimpleGrid>
    </div>
  )
}

export default GameGrid

