import { gql } from '@apollo/client';

// * from github
export const CREATE_PLACE = gql`
  mutation CreatePlace($place: PlaceInput!) {
    createPlace(place: $place) {
      _id
      __typename
      name
      areaName
      generalCategory
      specificCategory
      reviewState
      publishState
      imageUrls
      coordinates {
        latitude
        longitude
      }
      openingHours {
        days {
          dayNumber
          timeRanges {
            openTime
            closeTime
          }
        }
      }
      floors {
        _id
        __typename
        floorCode
        order
        floorMap {
          imageUrl
        }
        locations {
          _id
          __typename
          description
          imageUrls
          floorMapCoordinates {
            x
            y
          }
          restrooms {
            ... on SharedRestroom {
              __typename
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
              __typename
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
      isFree
      menu {
        imageUrls
      }
      items {
        name
        price
        currencyCode
        imageUrls
      }
      paymentOption {
        isCashOnly
        requiresTax
      }
      accessMethods
    }
  }
`;

// * neatly arranged
// export const CREATE_PLACE = gql`
//   mutation CreatePlace($place: PlaceInput) {
//     createPlace(place: $place) {
//       _id
//       __typename
//       name
//       areaName
//       generalCategory
//       specificCategory
//       coordinates {
//         latitude
//         longitude
//       }
//       reviewState
//       imageUrls
//       items {
//         name
//         price
//         currencyCode
//         imageUrls
//       }
//       floors {
//         _id
//         __typename
//         floorCode
//         order
//         locations {
//           _id
//           __typename
//           description
//           imageUrls
//           restrooms {
//             ... on SharedRestroom {
//               __typename
//               gender
//               type
//               imageUrls
//               toilet {
//                 standardCount
//                 accessibleCount
//               }
//               urinal {
//                 standardCount
//                 hasTroughUrinal
//               }
//             }
//             ... on PrivateRestroom {
//               __typename
//               gender
//               type
//               imageUrls
//               roomCount
//               toilet {
//                 hasStandardToilet
//                 hasAccessibleToilet
//               }
//               urinal {
//                 hasStandardUrinal
//                 hasTroughUrinal
//               }
//             }
//           }
//         }
//       }
//     }
//   }
// `;

// * worked weeks ago
// export const CREATE_PLACE = gql`
//   mutation CreatePlace($place: PlaceInput) {
//     createPlace(place: $place) {
//       _id
//       __typename
//       name
//       generalCategory
//       specificCategory
//       reviewState
//       imageUrls
//       items {
//         name
//         price
//         currencyCode
//         imageUrls
//       }
//       coordinates {
//         latitude
//         longitude
//       }
//       floors {
//         _id
//         __typename
//         floorCode
//         order
//         locations {
//           _id
//           __typename
//           description
//           imageUrls
//           restrooms {
//             ... on SharedRestroom {
//               __typename
//               gender
//               type
//               imageUrls
//               toilet {
//                 standardCount
//                 accessibleCount
//               }
//               urinal {
//                 standardCount
//                 hasTroughUrinal
//               }
//             }
//             ... on PrivateRestroom {
//               __typename
//               gender
//               type
//               imageUrls
//               roomCount
//               toilet {
//                 hasStandardToilet
//                 hasAccessibleToilet
//               }
//               urinal {
//                 hasStandardUrinal
//                 hasTroughUrinal
//               }
//             }
//           }
//         }
//       }
//     }
//   }
// `;

// export const CREATE_PLACE = gql`
//   mutation CreatePlace($place: PlaceInput) {
//     createPlace(place: $place) {
//       _id
//       __typename
//       name
//       generalCategory
//       specificCategory
//       imageUrls
//       coordinates {
//         latitude
//         longitude
//       }
//       floors {
//         _id
//         __typename
//         floorCode
//         order
//         locations {
//           _id
//           __typename
//           name
//           description
//           restrooms {
//             _id
//             __typename
//             gender
//             type
//             imageUrls
//             sink {
//               faucetCount
//             }
//             toilet {
//               standardCount
//               accessibleCount
//             }
//             urinal {
//               standardCount
//               hasTroughUrinal
//             }
//           }
//         }
//       }
//     }
//   }
// `;
