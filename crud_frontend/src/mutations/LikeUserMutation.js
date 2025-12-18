import { graphql, commitMutation } from "react-relay";
import environment from "@/RelayEnvironment";

const mutation = graphql`
  mutation LikeUserMutation($id: Int!, $unlike: Boolean!) {
    likeUser(id: $id, unlike: $unlike) {
      id
      likesCount
    }
  }
`;

export function toggleLike(userId, currentLikes, isLiked) {
  commitMutation(environment, {
    mutation,
    variables: {
      id: Number(userId),
      unlike: isLiked,
    },
    optimisticResponse: {
      likeUser: {
        id: String(userId),
        likesCount: isLiked ? currentLikes - 1 : currentLikes + 1,
      },
    },
  });
}
