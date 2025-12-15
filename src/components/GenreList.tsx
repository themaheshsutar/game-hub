import useGenres, { type Genre } from "@/hooks/useGenres";
import getCroppedImageUrl from "@/services/image-url";
import { Box, Button, Heading, HStack, Image } from "@chakra-ui/react";
import GenreSkeleton from "./GenreSkeleton";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ onSelectGenre, selectedGenre }: Props) => {
  const { data, isLoading, error } = useGenres();
  const skeletons = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  ];

  if (error) return null;

  return (
    <>
      <Heading fontSize="2xl" marginBottom={3}>
        Genres
      </Heading>

      {isLoading && (
        <ul>
          {skeletons.map((skeleton) => (
            <GenreSkeleton key={skeleton} />
          ))}
        </ul>
      )}

      <Box as="ul">
        {data.map((genre) => (
          <Box as="li" key={genre.id} paddingY="5px">
            <HStack gap={2} align="center" w="100%">
              <Image
                objectFit="cover"
                boxSize="32px"
                borderRadius={8}
                src={getCroppedImageUrl(genre.image_background)}
              />
              <Button
                fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"}
                onClick={() => onSelectGenre(genre)}
                padding={1}
                fontSize="md"
                variant="plain"
                whiteSpace="normal"
                overflowWrap="anywhere"
                flex={1}
                textAlign="left"
                display="flex"
                alignItems="center"
                justifyContent="flex-start"
                _hover={{ textDecoration: "underline" }}
              >
                {genre.name}
              </Button>
            </HStack>
          </Box>
        ))}
      </Box>
    </>
  );
};

export default GenreList;
