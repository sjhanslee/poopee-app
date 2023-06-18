import { gql } from '@apollo/client';

export const DELETE_RESTROOM_SUGGESTION = gql`
  mutation Mutation($removeRestroomSuggestionId: ID!) {
    removeRestroomSuggestion(id: $removeRestroomSuggestionId) {
      msg
    }
  }
`;
