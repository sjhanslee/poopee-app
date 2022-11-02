import React, { memo, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, RequiredTextField } from '@components';
import CategoryItems from './CategoryItems';
import MultipleFloorsQuestion from './MultipleFloorsQuestion';
import CostStatusItems from './CostStatusItems';
import AdditionalChecklistModal from './AdditionalChecklistModal';
import { BOTTOM_INSET } from '@constants';

interface PlaceInfoProps {
  placeInfo: any;
  updatePlaceInfo: any;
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
  const [isAdditionalChecklistModalVisible, setIsAdditionalChecklistModalVisible] = useState(false);

  useEffect(() => {
    console.log('🔥 PlaceInfo MOUNT');
    return () => console.log('🔥 PlaceInfo UNMOUNT');
  }, []);

  const toggleAdditionalChecklistModalVisibility = () => {
    setIsAdditionalChecklistModalVisible((prevState) => !prevState);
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
        onBlur={onBlurNameField}
        // labelType={}
        // name={'name'}
        // onChangeText={updatePlaceInfo}
      />

      <CategoryItems
        currentGeneralCategory={placeInfo.generalCategory}
        updatePlaceInfo={updatePlaceInfo}
        showErrorMessage={showCategoryErrorMessage}
        setShowErrorMessage={setShowCategoryErrorMessage}
      />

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

      {isAdditionalChecklistModalVisible && (
        <AdditionalChecklistModal
          ref={featuresInfoRef}
          currentFeaturesInfo={placeInfo.featuresInfo}
          isVisible={isAdditionalChecklistModalVisible}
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
  additional_button: {
    alignSelf: 'flex-start',
    marginTop: 24,
  },
});

// export default memo(PlaceInfo); // works but commenting out
export default PlaceInfo;
