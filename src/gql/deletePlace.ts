import { gql } from '@apollo/client';

export const DELETE_PLACE = gql`
  mutation DeletePlace($deletePlaceId: ID!) {
    deletePlace(id: $deletePlaceId) {
      msg
    }
  }
`;
