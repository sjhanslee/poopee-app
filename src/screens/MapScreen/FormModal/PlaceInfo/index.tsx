import React, { memo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, RequiredTextField } from '@components';
import CategoryItems from './CategoryItems';
import MultipleFloorsQuestion from './MultipleFloorsQuestion';
import CostStatusItems from './CostStatusItems';
import AdditionalChecklistModal from './AdditionalChecklistModal';
import { BOTTOM_INSET } from '@constants';

/*
  todo: decide whether to delete margin-related props from components (e.g. Labels) or to keep them
*/

interface PlaceInfoProps {
  placeInfo: any;
  updatePlaceInfo: any;
  showPlaceNameErrorMessage: boolean;
  setShowPlaceNameErrorMessage: any;
  showPlaceCategoryErrorMessage: boolean;
  setShowPlaceCategoryErrorMessage: any;
  placeHasMultipleFloorsRef: any;
  placeFloorsDescriptionRef: any;
  placeCostStatusRef: any;
  placeFeaturesInfoRef: any;
}

const PlaceInfo = ({
  placeInfo,
  updatePlaceInfo,
  showPlaceNameErrorMessage,
  setShowPlaceNameErrorMessage,
  showPlaceCategoryErrorMessage,
  setShowPlaceCategoryErrorMessage,
  placeHasMultipleFloorsRef,
  placeFloorsDescriptionRef,
  placeCostStatusRef,
  placeFeaturesInfoRef,
}: PlaceInfoProps) => {
  console.log('🔥🔥🔥PlaceInfo:', placeInfo.facilities, placeInfo.amenities, placeInfo.accessibilityFeatures);
  const [isAdditionalChecklistModalVisible, setIsAdditionalChecklistModalVisible] = useState(false);

  const toggleAdditionalChecklistModalVisibility = () => {
    setIsAdditionalChecklistModalVisible((prevState) => !prevState);
  };

  const onBlurPlaceName = () => {
    if (!placeInfo.name) {
      setShowPlaceNameErrorMessage(true);
    } else {
      setShowPlaceNameErrorMessage(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scroll_view_content_wrapper}
      style={styles.vertical_scroll_view_wrapper}
    >
      <RequiredTextField
        label={'Place name'}
        placeholder={'New York Public Library - Bryant Park'}
        value={placeInfo.name}
        showErrorMessage={showPlaceNameErrorMessage}
        errorMessage={'Please enter a name for this place'}
        onChangeText={(text: string) => updatePlaceInfo('name', text)}
        onBlur={onBlurPlaceName}
        // labelType={}
        // name={'name'}
        // onChangeText={updatePlaceInfo}
      />

      <CategoryItems
        currentGeneralCategory={placeInfo.generalCategory}
        updatePlaceInfo={updatePlaceInfo}
        showPlaceCategoryErrorMessage={showPlaceCategoryErrorMessage}
        setShowPlaceCategoryErrorMessage={setShowPlaceCategoryErrorMessage}
      />

      <MultipleFloorsQuestion
        ref={placeHasMultipleFloorsRef}
        placeFloorsDescriptionRef={placeFloorsDescriptionRef}
        currentMultipleFloorsState={placeInfo.hasMultipleFloors}
        currentFloorsDescription={placeInfo.floorsDescription}
      />

      <CostStatusItems ref={placeCostStatusRef} currentStatus={placeInfo.costStatus} />

      {/* <FeatureItems
        ref={placeCostStatusRef}
        label={'Cost to use restroom'}
        canOnlySelectOne
        features={TEMP_PLACE_COST_STATUSES}
        currentStatus={placeInfo.costStatus}
      /> */}

      <Button
        title={'Additional checklist'}
        iconLeft={'add'}
        buttonType={'text'}
        onPress={toggleAdditionalChecklistModalVisibility}
        buttonStyle={styles.additional_button}
      />

      {isAdditionalChecklistModalVisible && (
        <AdditionalChecklistModal
          ref={placeFeaturesInfoRef}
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
