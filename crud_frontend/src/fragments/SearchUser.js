import { graphql } from "react-relay";

const SearchUser_user = graphql`
  fragment SearchUser_user on UserType {
    id
    username
    email
    firstName
    lastName
  }
`;

export default SearchUser_user;
