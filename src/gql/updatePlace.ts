import { gql } from '@apollo/client';

// todo: might have to remove some lines

//   mutation Mutation($updatePlaceId: ID!, $place: PlaceInput!) {
export const UPDATE_PLACE = gql`
  mutation UpdatePlace($updatePlaceId: ID!, $place: PlaceInput!) {
    updatePlace(id: $updatePlaceId, place: $place) {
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
      publishState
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
        _id
        floorCode
        order
        floorMap {
          imageUrl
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

// reviewState
