import { gql } from '@apollo/client';

// TODO: delete query

export const GET_PENDING_PLACES = gql`
  query GetPendingPlaces {
    getPendingPlaces {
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
      mainImageUrl
      restroomImages {
        gender
        type
        floorCode
        url
      }
      imageCount
      restroomFeatures {
        gender
        feature
      }
      locationCount
      isFree
      itemCount
      createdAt
      updatedAt
    }
  }
`;
