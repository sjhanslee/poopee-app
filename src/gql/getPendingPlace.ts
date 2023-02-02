import { gql } from '@apollo/client';

export const GET_PENDING_PLACE = gql`
  query Place($placeId: ID!) {
    place(id: $placeId) {
      _id
      name
      areaName
      generalCategory
      specificCategory
      coordinates {
        latitude
        longitude
      }
      reviewState
      imageUrls
      items {
        name
        price
        currencyCode
        imageUrls
      }
      floors {
        _id
        floorCode
        order
        restroomFeatures {
          gender
          feature
        }
        locations {
          _id
          description
          imageUrls
          restrooms {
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
                hasTroughUrinal
                hasStandardUrinal
              }
            }
          }
        }
      }
    }
  }
`;

// restroomFeatures {
//   gender
//   feature
// }
