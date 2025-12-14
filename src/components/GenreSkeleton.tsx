import { Box, HStack, Skeleton, SkeletonText } from "@chakra-ui/react";

const GenreSkeleton = () => {
  return (
    <Box as="li" paddingY="5px">
      <HStack>
        <Skeleton boxSize="32px" borderRadius={8} />
        <SkeletonText noOfLines={1} width="120px" />
      </HStack>
    </Box>
  );
};

export default GenreSkeleton;
