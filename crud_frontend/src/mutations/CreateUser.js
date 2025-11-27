import { graphql, commitMutation } from "react-relay";
import environment from "@/RelayEnvironment";
import UserCard_user from "@/fragments/UserCard";

const mutation = graphql`
  mutation CreateUserMutation($data: UserInput!) {
    createUser(data: $data) {
      ...UserCard_user
    }
  }
`;

export function createUser(inputData, onCompleted, onError) {
  commitMutation(environment, {
    mutation,
    variables: { data: inputData },
    onCompleted,
    onError,
  });
}
