import { gql } from '@apollo/client';

// ! I forgot whether if it's better to fetch minimum amount of data or it doesn't matter due to caching
// ! (currently, only items, cheapestItem, and floors are needed here)
// TODO: when adding/removing fields here, make sure approving submission works afterwards!
// added cheapestItem to query (added logic in 'PendingPlaceDetailsScreen' -> 'cleansedPendingPlace' to remove this object for ReviewFormModal)

export const GET_PENDING_PLACE = gql`
  query GetPlace($getPlaceId: ID!) {
    getPlace(id: $getPlaceId) {
      reviewState
      publishState
      name
      areaName
      generalCategory
      specificCategory
      coordinates {
        latitude
        longitude
      }
      imageUrls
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
        floorCode
        order
        floorMap {
          imageUrl
        }
        locations {
          description
          imageUrls
          floorMapCoordinates {
            x
            y
          }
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
              sink {
                faucetCount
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
      cheapestItem {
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

// ! Testing to see if these should be out
// _id (place) // ! should not be included
// _id (floors) // ! should not be included
// _id (locations) // ! should not be included
// _id (SharedRestroom) // ! should not be included
// _id (PrivateRestroom) // ! should not be included
// ! took this out temporarily
// reviewState
// ! shouldn't use this in AdminScreen (during Submissions Review)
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
