import { gql } from '@apollo/client';

export const GET_PLACES_NEARBY = gql`
  query GetPlacesNearby($coordinates: CoordinatesInput!, $genders: [String]) {
    getPlacesNearby(coordinates: $coordinates, genders: $genders) {
      _id
      name
      areaName
      generalCategory
      specificCategory
      coordinates {
        latitude
        longitude
      }
      mainImageUrl
      restroomImages {
        gender
        type
        floorCode
        url
      }
      imageUrls
      restroomFeatures {
        gender
        feature
      }
      locationCount
      cheapestItem {
        price
        currencyCode
      }
      createdAt
      updatedAt
    }
  }
`;
