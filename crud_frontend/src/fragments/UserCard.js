// import { graphql } from "react-relay";

// const UserCard_user = graphql`
//   fragment UserCard_user on UserType {
//     id
//     username
//     email
//     firstName
//     lastName
//     createdAt
//     dateOfBirth
//     city
//     state
//     country
//     likesCount
//   }
// `;

// export default UserCard_user;

import { graphql } from "react-relay";

const UserCard_user = graphql`
  fragment UserCard_user on UserType {
    id
    username
    email
    firstName
    lastName
    createdAt
    dateOfBirth
    city
    state
    country
    likesCount
  }
`;

export default UserCard_user;
