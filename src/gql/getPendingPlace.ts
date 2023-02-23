import { gql } from '@apollo/client';

export const GET_PENDING_PLACE = gql`
  query Place($placeId: ID!) {
    place(id: $placeId) {
      name
      areaName
      generalCategory
      specificCategory
      reviewState
      publishState
      coordinates {
        latitude
        longitude
      }
      imageUrls
      floors {
        floorCode
        order

        locations {
          description
          imageUrls
          restrooms {
            ... on SharedRestroom {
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
            }
          }
        }
      }
      items {
        name
        price
        currencyCode
        imageUrls
      }
    }
  }
`;

// ! Testing to see if these should be out
// _id (place) // ! should not be included
// _id (floors) // ! should not be included
// _id (locations) // ! should not be included
// _id (SharedRestroom) // ! should not be included
// _id (PrivateRestroom) // ! should not be included
// ! took this out temporarily
// reviewState
// ! shouldn't use this during Submissions Review
// restroomFeatures {
//   gender
//   feature
// } (floors)

// name
// areaName
// generalCategory
// specificCategory
// coordinates {
//   latitude
//   longitude
// }
// imageUrls
