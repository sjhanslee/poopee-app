import React, { memo, useState } from 'react';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Button, Label, RequiredTextField, Text } from '@components';
import CategorySelectionModal from './CategorySelectionModal';
import { BOTTOM_INSET, colors, fontColors } from '@constants';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: install camera library and work on adding photos

interface PlaceMainInfoProps {
  placeInfo: any;
  updatePlaceInfo: (name: string, value: any) => void;
  // setPlaceInfo: (prevInfo: any) => void;
  hasMultipleFloors: boolean;
  setHasMultipleFloors: any;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showCategoryErrorMessage: boolean;
  setShowCategoryErrorMessage: any;
}

const PlaceMainInfo = ({
  placeInfo,
  updatePlaceInfo,
  // setPlaceInfo,
  hasMultipleFloors,
  setHasMultipleFloors,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage,
}: PlaceMainInfoProps) => {
  const [showCategorySelectionModal, setShowCategorySelectionModal] = useState<boolean>(false);

  const toggleCategorySelectionModalVisibility = () => {
    setShowCategorySelectionModal((prevState) => !prevState);
  };

  const toggleMultipleFloorsState = () => {
    setHasMultipleFloors((prevState) => !prevState);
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
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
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
              placeInfo.specificCategory || placeInfo.generalCategory || 'Select a category'
              // 'Select a category  Select a category Select a category select'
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

      <View style={styles.photos_section_wrapper}>
        <Label text={'Photos'} />
        <Text style={styles.photos_section_description_text}>
          Upload representative photos of the place (building exterior, popular indoor areas, etc.)
        </Text>
        <View style={styles.photos_wrapper}>
          <View style={styles.photo_wrapper}>
            <Text>Exterior photo</Text>
          </View>
          <View style={styles.photo_wrapper}>
            <Text>Interior photo</Text>
          </View>
        </View>
      </View>

      <View style={styles.multiple_floors_line_wrapper}>
        <Label text={'Are there multiple floors?'} />
        <Switch
          value={hasMultipleFloors}
          onValueChange={toggleMultipleFloorsState}
          style={styles.multiple_floors_switch}
        />
      </View>

      {/* <CategoryItems
        currentGeneralCategory={placeInfo.generalCategory}
        updatePlaceInfo={updatePlaceInfo}
        showErrorMessage={showCategoryErrorMessage}
        setShowErrorMessage={setShowCategoryErrorMessage}
      /> */}

      {/* <MultipleFloorsQuestion
        ref={hasMultipleFloorsRef}
        floorsDescriptionRef={floorsDescriptionRef}
        currentMultipleFloorsState={placeInfo.hasMultipleFloors}
        currentFloorsDescription={placeInfo.floorsDescription}
      /> */}

      {/* <CostStatusItems ref={costStatusRef} currentStatus={placeInfo.costStatus} /> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    //
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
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

  photos_section_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  photos_section_description_text: {
    marginTop: 8,
    marginBottom: 12,
  },
  photos_wrapper: {
    flexDirection: 'row',
  },
  photo_wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 100,
    marginRight: 16, // ! second photo doesn't need this
    padding: 16,
    backgroundColor: colors.LIGHT_GRAY, // ! color too dark
    borderRadius: 10,
  },

  multiple_floors_line_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 24,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  multiple_floors_switch: {
    marginLeft: 16,
  },
});

// export default memo(PlaceMainInfo); // works but commenting out
export default PlaceMainInfo;
