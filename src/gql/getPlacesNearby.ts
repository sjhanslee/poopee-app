import { gql } from '@apollo/client';

export const GET_PLACES_NEARBY = gql`
  query GetPlacesNearby(
    $coordinates: CoordinatesInput!
    $genders: [Gender!]
    $restroomTypes: [RestroomType!]
    $restroomFeatures: [RestroomFeature!]
    $categories: [CategoriesInput!]
    $reviewStates: [ReviewState!]
    $publishStates: [PublishState!]
    $limit: Int
    $offset: Int
  ) {
    getPlacesNearby(
      coordinates: $coordinates
      genders: $genders
      restroomTypes: $restroomTypes
      restroomFeatures: $restroomFeatures
      categories: $categories
      reviewStates: $reviewStates
      publishStates: $publishStates
      limit: $limit
      offset: $offset
    ) {
      _id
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
      mainImageUrl
      openingHours {
        days {
          dayNumber
          timeRanges {
            openTime
            closeTime
          }
        }
      }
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

// paymentOption {
//   isCashOnly
// }
// accessMethods
