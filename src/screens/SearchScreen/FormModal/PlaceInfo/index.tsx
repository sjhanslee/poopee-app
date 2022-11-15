import React, { memo, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, FullscreenModal, Heading, Icon, Label, RequiredTextField, Text } from '@components';
import CategorySelectionModal from './CategorySelectionModal';
import CategoryItems from './CategoryItems';
import MultipleFloorsQuestion from './MultipleFloorsQuestion';
import CostStatusItems from './CostStatusItems';
import AdditionalChecklistModal from './AdditionalChecklistModal';
import { BOTTOM_INSET, fontColors } from '@constants';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information

interface PlaceInfoProps {
  placeInfo: any;
  updatePlaceInfo: (name: string, value: any) => void;
  // setPlaceInfo: () => void;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showCategoryErrorMessage: boolean;
  setShowCategoryErrorMessage: any;
  hasMultipleFloorsRef: any;
  floorsDescriptionRef: any;
  costStatusRef: any;
  featuresInfoRef: any;
}

const PlaceInfo = ({
  placeInfo,
  updatePlaceInfo,
  // setPlaceInfo,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage,
  hasMultipleFloorsRef,
  floorsDescriptionRef,
  costStatusRef,
  featuresInfoRef,
}: PlaceInfoProps) => {
  // console.log('🔥🔥🔥PlaceInfo:', placeInfo.facilities, placeInfo.amenities, placeInfo.accessibilityFeatures);
  const [showAdditionalChecklistModal, setShowAdditionalChecklistModal] = useState<boolean>(false);
  const [showCategorySelectionModal, setShowCategorySelectionModal] = useState<boolean>(false);

  // useEffect(() => {
  //   console.log('🔥 PlaceInfo MOUNT');
  //   return () => console.log('🔥 PlaceInfo UNMOUNT');
  // }, []);

  const toggleCategorySelectionModalVisibility = () => {
    setShowCategorySelectionModal((prevState) => !prevState);
  };

  const toggleAdditionalChecklistModalVisibility = () => {
    setShowAdditionalChecklistModal((prevState) => !prevState);
  };

  const onBlurNameField = () => {
    if (!placeInfo.name) {
      setShowNameErrorMessage(true);
    } else {
      setShowNameErrorMessage(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scroll_view_content_wrapper}
      style={styles.vertical_scroll_view_wrapper}
    >
      <RequiredTextField
        labelText={'Place name'}
        placeholder={'New York Public Library - Bryant Park'}
        value={placeInfo.name}
        showErrorMessage={showNameErrorMessage}
        errorMessage={'Please enter a name for this place'}
        onChangeText={(text: string) => updatePlaceInfo('name', text)}
        // onChangeText={(text: string) => updatePlaceInfo('name', text)}
        onBlur={onBlurNameField}
        // labelType={}
        // name={'name'}
        // onChangeText={updatePlaceInfo}
      />

      <View style={styles.category_selection_and_error_message_wrapper}>
        <View style={styles.category_selection_wrapper}>
          <Label
            text={'Category'}
            isRequiredField
            isRedText={showCategoryErrorMessage}
            wrapperStyle={styles.category_label_text_wrapper}
          />
          <Button
            text={
              placeInfo.specificCategory ||
              placeInfo.generalCategory ||
              'Select a category  Select a category Select a category select'
            }
            buttonType={'text'}
            iconRight={'chevron_down'}
            onPress={toggleCategorySelectionModalVisibility}
            buttonStyle={styles.select_category_button}
            textStyle={styles.selected_category_text}
          />
        </View>
        {showCategoryErrorMessage && (
          <Text style={styles.error_message}>{'Please select a category for this place'}</Text>
        )}
      </View>

      {showCategorySelectionModal && (
        <CategorySelectionModal
          currentGeneralCategory={placeInfo.generalCategory}
          currentSpecificCategory={placeInfo.specificCategory}
          isVisible={showCategorySelectionModal}
          toggleVisibility={toggleCategorySelectionModalVisibility}
          updatePlaceInfo={updatePlaceInfo}
          setShowCategoryErrorMessage={setShowCategoryErrorMessage}
        />
      )}

      {/* <CategoryItems
        currentGeneralCategory={placeInfo.generalCategory}
        updatePlaceInfo={updatePlaceInfo}
        showErrorMessage={showCategoryErrorMessage}
        setShowErrorMessage={setShowCategoryErrorMessage}
      /> */}

      <MultipleFloorsQuestion
        ref={hasMultipleFloorsRef}
        floorsDescriptionRef={floorsDescriptionRef}
        currentMultipleFloorsState={placeInfo.hasMultipleFloors}
        currentFloorsDescription={placeInfo.floorsDescription}
      />

      <CostStatusItems ref={costStatusRef} currentStatus={placeInfo.costStatus} />

      {/* <FeatureItems
        ref={costStatusRef}
        label={'Cost to use restroom'}
        canOnlySelectOne
        features={TEMP_PLACE_COST_STATUSES}
        currentStatus={placeInfo.costStatus}
      /> */}

      <Button
        text={'Additional checklist'}
        iconLeft={'add'}
        buttonType={'text'}
        onPress={toggleAdditionalChecklistModalVisibility}
        buttonStyle={styles.additional_button}
      />

      {showAdditionalChecklistModal && (
        <AdditionalChecklistModal
          ref={featuresInfoRef}
          currentFeaturesInfo={placeInfo.featuresInfo}
          isVisible={showAdditionalChecklistModal}
          toggleVisibility={toggleAdditionalChecklistModalVisibility}
          updatePlaceInfo={updatePlaceInfo}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scroll_view_wrapper: {
    //
  },
  vertical_scroll_view_content_wrapper: {
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height
  },

  category_selection_and_error_message_wrapper: {
    marginBottom: 24,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  category_selection_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  category_label_text_wrapper: {
    marginHorizontal: 16,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  select_category_button: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  selected_category_text: {
    flex: 1,
    textAlign: 'right',
  },
  error_message: {
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
  },

  additional_button: {
    alignSelf: 'flex-start',
    marginTop: 24,
  },
});

// export default memo(PlaceInfo); // works but commenting out
export default PlaceInfo;
