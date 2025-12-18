import { graphql, commitMutation } from "react-relay";
import environment from "@/RelayEnvironment";

const mutation = graphql`
  mutation LoginWithGoogleMutation($token: String!) {
    loginWithGoogle(idTokenStr: $token) {
      token
      userId
      expiresAt
    }
  }
`;

export function loginWithGoogle(token, onSuccess, onError) {
  commitMutation(environment, {
    mutation,
    variables: { token },
    onCompleted: (response) => {
      // console.log("MUTATION RAW RESPONSE:", response);

      const data = response.loginWithGoogle;
      if (!data) {
        console.error("loginWithGoogle is null/undefined in response");
        onError?.(new Error("No data from loginWithGoogle"));
        return;
      }

      onSuccess(data);
    },
    onError,
  });
}
