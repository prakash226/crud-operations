import { graphql } from "react-relay";

export const UsersPaginationFragment = graphql`
  fragment UsersPaginationFragment on Query
  @refetchable(queryName: "UsersPaginationRefetchQuery") {
    usersConnection(first: $first, after: $after)
      @connection(key: "UsersPagination_usersConnection") {
      edges {
        node {
          id
          ...UserCard_user
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;
