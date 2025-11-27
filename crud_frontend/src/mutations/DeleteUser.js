import { graphql, commitMutation } from "react-relay";
import environment from "@/RelayEnvironment";

const mutation = graphql`
  mutation DeleteUserMutation($id: Int!) {
    deleteUser(id: $id)
  }
`;

export function deleteUser(id, onCompleted, onError) {
  commitMutation(environment, {
    mutation,
    variables: { id },
    onCompleted,
    onError,
  });
}
