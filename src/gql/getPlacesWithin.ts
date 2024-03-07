import { gql } from '@apollo/client';

// ! not being used

export const GET_PLACES_WITHIN = gql`
  query GetPlacesWithin($rectangle: RectangleInput!, $genders: [String]) {
    getPlacesWithin(rectangle: $rectangle, genders: $genders) {
      _id
      name
      areaName
      generalCategory
      specificCategory
      coordinates {
        latitude
        longitude
      }
      imageUrls
      mainImageUrl
      restroomImages {
        gender
        type
        floorCode
        url
      }
      restroomFeatures {
        gender
        feature
      }
      locationCount
      isFree
      cheapestItem {
        price
        currencyCode
      }
      createdAt
      updatedAt
    }
  }
`;
