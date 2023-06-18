import { gql } from '@apollo/client';

export const ADD_RESTROOM_SUGGESTION = gql`
  mutation Mutation($restroomSuggestion: RestroomSuggestionInput!) {
    addRestroomSuggestion(restroomSuggestion: $restroomSuggestion) {
      _id
      placeId
      floorId
      locationId
      createdAt
      updatedAt
      restroom {
        ... on SharedRestroom {
          _id
          gender
          type
          imageUrls
          toilet {
            standardCount
            accessibleCount
          }
          urinal {
            standardCount
            hasTroughUrinal
          }
          sink {
            faucetCount
          }
        }
        ... on PrivateRestroom {
          _id
          gender
          type
          imageUrls
          roomCount
          toilet {
            hasStandardToilet
            hasAccessibleToilet
          }
          urinal {
            hasStandardUrinal
            hasTroughUrinal
          }
          sink {
            hasFaucet
          }
        }
      }
    }
  }
`;
// ! delete
// import { gql } from '@apollo/client';

// export const ADD_RESTROOM_SUGGESTION = gql`
//   mutation Mutation($restroomSuggestion: RestroomSuggestionInput!) {
//     addRestroomSuggestion(restroomSuggestion: $restroomSuggestion) {
//       msg
//     }
//   }
// `;
