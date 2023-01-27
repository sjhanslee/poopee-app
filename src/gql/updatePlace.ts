import { gql } from '@apollo/client';

// todo: might have to remove some lines

export const UPDATE_PLACE = gql`
  mutation Mutation($updatePlaceId: ID!, $place: PlaceInput!) {
    updatePlace(id: $updatePlaceId, place: $place) {
      _id
      name
      areaName
      generalCategory
      specificCategory
      reviewState
      imageUrls
      items {
        name
        price
        currencyCode
        imageUrls
      }
      coordinates {
        latitude
        longitude
      }
      floors {
        _id
        floorCode
        order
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
                hasStandardUrinal
                hasTroughUrinal
              }
            }
          }
        }
      }
    }
  }
`;
