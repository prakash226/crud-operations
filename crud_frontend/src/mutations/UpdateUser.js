import { graphql, commitMutation } from "react-relay";
import environment from "@/RelayEnvironment";
import UserCard_user from "@/fragments/UserCard";

const mutation = graphql`
  mutation UpdateUserMutation($id: Int!, $data: UserUpdateInput!) {
    updateUser(id: $id, data: $data) {
      ...UserCard_user
    }
  }
`;

export function updateUser(id, inputData, onCompleted, onError) {
  commitMutation(environment, {
    mutation,
    variables: { id, data: inputData },
    onCompleted,
    onError,
  });
}
