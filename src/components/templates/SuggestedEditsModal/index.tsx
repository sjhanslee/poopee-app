import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useMutation } from '@apollo/client';
import ViewImageModal from '../ViewImageModal';
import { Button, Divider, Label } from '@atoms';
import { BottomButton } from '@molecules';
import { FullscreenModal, RestroomFixtureCountsAndImages } from '@organisms';
import { useToggle, useTranslation } from '@hooks';
import { RestroomInput, RestroomSuggestion } from '@types';
import { APPROVE_RESTROOM_SUGGESTION, DELETE_RESTROOM_SUGGESTION } from '@gql';
import { isProduction } from '@constants';

const IMAGE_HEIGHT = 150;

interface SuggestedEditsModalProps {
  initialRestroom: RestroomInput;
  suggestedEdits: RestroomSuggestion[];
  // restroomIndex?: number; // * not needed when updating restroom info for approved places - 5/30/2023
  isVisible: boolean;
  // isApprovedPlace?: boolean; // ! probs don't need this prop, can create logic using restroomIndex (if restroomIndex is undefined, it's an approved place)
  onClose: () => void;
  // onDone: (restroomIndex: number, restroom: RestroomInput) => void | ((restroom: RestroomInput) => void);
  // onDone: (restroom: RestroomInput, restroomIndex?: number) => void;
}

const SuggestedEditsModal: React.FC<SuggestedEditsModalProps> = ({
  initialRestroom,
  suggestedEdits,
  isVisible,
  onClose,
}) => {
  const { t } = useTranslation();
  const [showViewImageModal, toggleViewImageModal] = useToggle();

  const [approveRestroomSuggestion, { loading: approveLoading, error: approveError, data: approveData }] = useMutation(
    APPROVE_RESTROOM_SUGGESTION,
    {
      onCompleted: () => {
        Alert.alert('Success!', 'The suggestion has been approved.', [
          {
            text: 'Close',
            onPress: () => {
              // navigation.goBack(); // * go back from PlaceDeetsScreen to AdminScreen
            },
          },
        ]);
      },
      onError: () => {
        Alert.alert(
          isProduction
            ? t('common.error_alert_message')
            : `SuggestedEditsModal approveRestroomSuggestion onError: ${approveError?.message} | ${approveError?.networkError?.result?.errors[0].message}`,
        );
      },
    },
  );

  const [removeRestroomSuggestion, { loading: deleteLoading, error: deleteError, data: deleteData }] = useMutation(
    DELETE_RESTROOM_SUGGESTION,
    {
      onCompleted: () => {
        Alert.alert('Success!', 'The suggestion has been deleted.', [
          {
            text: 'Close',
            onPress: () => {
              // navigation.goBack(); // * go back from PlaceDeetsScreen to AdminScreen
            },
          },
        ]);
      },
      onError: () => {
        Alert.alert(
          isProduction
            ? t('common.error_alert_message')
            : `SuggestedEditsModal removeRestroomSuggestion onError: ${deleteError?.message} | ${deleteError?.networkError?.result?.errors[0].message}`,
        );
      },
    },
  );

  const [selectedImageUrl, setSelectedImageUrl] = useState<string>('');

  const restroom = initialRestroom;

  const onPressImage = (imageUrl: string) => {
    setSelectedImageUrl(imageUrl);
    toggleViewImageModal(); // * show view image modal
  };

  const onPressApproveSuggestedEdit = (suggestionId: string) => {
    Alert.alert(
      t('suggested_edits_modal.approve_button_alert_title'),
      t('suggested_edits_modal.approve_button_alert_message'),
      [
        { text: t('suggested_edits_modal.approve'), onPress: () => approveSuggestion(suggestionId) },
        { text: t('common.cancel'), style: 'cancel' },
      ],
    );
  };

  const approveSuggestion = async (suggestionId: string) => {
    try {
      const result = await approveRestroomSuggestion({
        variables: { approveRestroomSuggestionId: suggestionId },
      });
      if (result.data.approveRestroomSuggestion.msg === 'success') {
      }
    } catch (err) {
      if (isProduction) {
        Alert.alert(t('common.error_alert_message'));
      } else {
        Alert.alert(`SuggestedEditsModal approveSuggestion error: ${err}`);
        console.warn('❌ deleteSuggestion error', JSON.stringify(err, null, 2));
      }
    }
  };

  const onPressDeleteSuggestedEdit = (suggestionId: string) => {
    Alert.alert(
      t('suggested_edits_modal.delete_button_alert_title'),
      t('suggested_edits_modal.delete_button_alert_message'),
      [
        { text: t('common.delete'), onPress: () => deleteSuggestion(suggestionId) },
        { text: t('common.cancel'), style: 'cancel' },
      ],
    );
  };

  const deleteSuggestion = async (suggestionId: string) => {
    try {
      // DELETE_PLACE_START_TIME = new Date();
      const result = await removeRestroomSuggestion({ variables: { removeRestroomSuggestionId: suggestionId } });
    } catch (err) {
      if (isProduction) {
        Alert.alert(t('common.error_alert_message'));
      } else {
        Alert.alert(`SuggestedEditsModal deleteSuggestion error: ${err}`);
        console.warn('❌ deleteSuggestion error', JSON.stringify(err, null, 2));
      }
    }
  };

  return (
    <FullscreenModal
      headerTitleText={t(`suggested_edits_modal.${restroom.gender}_${restroom.type}_restroom_info`)}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <Label text={t('suggested_edits_modal.current_info')} wrapperStyle={[styles.label_wrapper, { marginTop: 16 }]} />
      <RestroomFixtureCountsAndImages restroom={initialRestroom} onPressImage={onPressImage} />
      <Divider thicknessLevel={'thin'} />

      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <View style={styles.suggested_edits_wrapper}>
          <Label text={t('suggested_edits_modal.suggested_edits')} wrapperStyle={styles.label_wrapper} />
          {suggestedEdits.map((suggestedEdit, index, array) => {
            return (
              <View key={index}>
                <RestroomFixtureCountsAndImages restroom={suggestedEdit.restroom} onPressImage={onPressImage} />
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    marginTop: 12,
                  }}
                >
                  <Button
                    text={t('suggested_edits_modal.approve')}
                    onPress={() => onPressApproveSuggestedEdit(suggestedEdit._id)}
                    buttonStyle={styles.approve_button}
                  />
                  <Button
                    text={t('common.delete')}
                    theme={'danger'}
                    onPress={() => onPressDeleteSuggestedEdit(suggestedEdit._id)}
                  />
                </View>
                {index !== array.length - 1 && (
                  <Divider thicknessLevel={'line'} style={{ marginVertical: 24, marginHorizontal: 40 }} />
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <>
        {showViewImageModal && (
          <ViewImageModal imageUrl={selectedImageUrl} isVisible={true} onClose={toggleViewImageModal} />
        )}
      </>

      <BottomButton
        text={t('common.close')}
        onPress={onClose}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {},
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
  },

  suggested_edits_wrapper: {},
  label_wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
  },

  // * RESTROOM IMAGES
  horizontal_scrollable_images_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  pressable_image_text_content: {
    marginRight: 4,
  },
  image_pressed: {
    opacity: 0.7,
  },
  image: {
    height: IMAGE_HEIGHT,
    borderRadius: 15,
  },

  approve_button: {
    marginRight: 24,
  },
});

export default SuggestedEditsModal;
