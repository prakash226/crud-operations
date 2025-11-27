import { graphql } from "react-relay";

const UserCard_user = graphql`
  fragment UserCard_user on UserType {
    id
    username
    firstName
    lastName
    email
    dateOfBirth
  }
`;

export default UserCard_user;
