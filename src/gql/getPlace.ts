import { gql } from '@apollo/client';

export const GET_PLACE = gql`
  query GetPlace($getPlaceId: ID!) {
    getPlace(id: $getPlaceId) {
      reviewState
      publishState
      floors {
        _id
        floorCode
        order
        floorMap {
          imageUrl
        }
        restroomFeatures {
          gender
          feature
        }
        locations {
          _id
          description
          imageUrls
          floorMapCoordinates {
            x
            y
          }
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

// export const GET_PLACE = gql`
//   query Place($placeId: ID!) {
//     place(id: $placeId) {
//       _id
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
//         floorCode
//         order
//         restroomFeatures {
//           gender
//           feature
//         }
//         locations {
//           _id
//           description
//           imageUrls
//           restrooms {
//             ... on SharedRestroom {
//               _id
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
//               _id
//               gender
//               type
//               imageUrls
//               roomCount
//               toilet {
//                 hasStandardToilet
//                 hasAccessibleToilet
//               }
//               urinal {
//                 hasTroughUrinal
//                 hasStandardUrinal
//               }
//             }
//           }
//         }
//       }
//     }
//   }
// `;

// * from github
// export const GET_PLACE = gql`
//   query GetPlace($id: ID!) {
//     place(id: $id) {
//       name
//       areaName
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
//         floorCode
//         order
//         locations {
//           description
//           imageUrls
//           restrooms {
//             ... on SharedRestroom {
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
