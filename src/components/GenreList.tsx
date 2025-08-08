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
import getCroppedImageUrl from "@/Services/image-url";
import { HStack, Image, List, ListItem, Spinner, Text } from "@chakra-ui/react";


const GenreList = () => {
    const {data,isLoading,error} = useGenres();
    
    if(error) return null;

    if (isLoading) return <Spinner />
  return (
    <List>
        {data.map(genre => <ListItem key={genre.id} paddingY='5px'>
            <HStack>
                <Image boxSize='32px' borderRadius={8} src={getCroppedImageUrl(genre.image_background)} />
                <Text fontSize='lg'>{genre.name}</Text>
            </HStack>
        </ListItem>)}
    </List>
  )
}

export default GenreList
