import { gql } from '@apollo/client';

export const GET_PLACES_NEARBY = gql`
  query GetPlacesNearby(
    $coordinates: CoordinatesInput!
    $genders: [String]
    $restroomType: [String]
    $restroomFeature: [String]
    $categories: CategoriesInput
  ) {
    getPlacesNearby(
      coordinates: $coordinates
      genders: $genders
      restroomType: $restroomType
      restroomFeature: $restroomFeature
      categories: $categories
    ) {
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
      cheapestItem {
        price
        currencyCode
      }
      createdAt
      updatedAt
    }
  }
`;
