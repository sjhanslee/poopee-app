import { gql } from '@apollo/client';

export const APPROVE_RESTROOM_SUGGESTION = gql`
  mutation Mutation($approveRestroomSuggestionId: ID!) {
    approveRestroomSuggestion(id: $approveRestroomSuggestionId) {
      msg
    }
  }
`;
