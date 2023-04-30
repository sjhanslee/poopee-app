import { gql } from '@apollo/client';

export const GET_PLACES_NEARBY = gql`
  query GetPlacesNearby(
    $coordinates: CoordinatesInput!
    $genders: [Gender!]
    $restroomTypes: [RestroomType!]
    $restroomFeatures: [RestroomFeature!]
    $categories: [CategoriesInput!]
    $limit: Int
    $offset: Int
  ) {
    getPlacesNearby(
      coordinates: $coordinates
      genders: $genders
      restroomTypes: $restroomTypes
      restroomFeatures: $restroomFeatures
      categories: $categories
      limit: $limit
      offset: $offset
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
