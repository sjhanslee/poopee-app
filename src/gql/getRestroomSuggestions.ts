import { gql } from '@apollo/client';

export const GET_RESTROOM_SUGGESTIONS = gql`
  query Query($placeId: String!) {
    getRestroomSuggestions(placeId: $placeId) {
      _id
      placeId
      locationId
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
