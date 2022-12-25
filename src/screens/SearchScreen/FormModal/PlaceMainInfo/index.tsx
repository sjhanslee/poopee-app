import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Button, ImageInputList, Label, RequiredTextField, Text } from '@components';
import CategorySelectionModal from './CategorySelectionModal';
import { BOTTOM_INSET, fontColors } from '@constants';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: find a way to take multiple photos
// todo: find a way to add multiple photos from library with react-native-image-picker
// todo: work on onPressImage (change image or delete image)

interface PlaceMainInfoProps {
  placeInfo: any;
  updatePlaceInfo: (name: string, value: any) => void;
  setPlaceInfo: (prevInfo: any) => void;
  // hasMultipleFloors: boolean;
  // setHasMultipleFloors: any;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showCategoryErrorMessage: boolean;
  setShowCategoryErrorMessage: any;
  // toggleCameraOrLibraryModalVisibility: () => void;
}

const PlaceMainInfo = ({
  placeInfo,
  updatePlaceInfo,
  setPlaceInfo,
  // hasMultipleFloors,
  // setHasMultipleFloors,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage,
}: // toggleCameraOrLibraryModalVisibility,
PlaceMainInfoProps) => {
  const [showCategorySelectionModal, setShowCategorySelectionModal] = useState<boolean>(false);

  // console.log('placeInfo.images:', JSON.stringify(placeInfo.images, null, 2));

  const toggleCategorySelectionModalVisibility = () => {
    setShowCategorySelectionModal((prevState) => !prevState);
  };

  // const toggleMultipleFloorsState = () => {
  //   setHasMultipleFloors((prevState) => !prevState);
  // };

  const addImage = (imageFiles: any) => {
    // console.log('PlaceMainInfo addImage', JSON.stringify(imageFiles, null, 2));
    setPlaceInfo((prevInfo) => {
      return { ...prevInfo, images: [...prevInfo.images, ...imageFiles] };
    });
  };

  const deleteImage = (imageUri: string) => {
    // console.log('PlaceMainInfo deleteImage', imageUri);
    setPlaceInfo((prevInfo) => {
      return { ...prevInfo, images: prevInfo.images.filter((image) => image.uri !== imageUri) };
    });
  };

  const replaceImage = (prevImageUri: string, newImageFile: any) => {
    // console.log('💋PlaceMainInfo replaceImage', newImageFile);
    setPlaceInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo.images.findIndex((image) => image.uri === prevImageUri);
      // console.log('💋💋💋 index:', index);
      // console.log('💋💋💋 1️⃣', prevInfo.images[0].uri);
      updatedInfo.images[index] = newImageFile;
      // console.log('💋💋💋 2️⃣', updatedInfo.images[0].uri);
      // updatedInfo.images[index].uri = newImageFile.uri; // ! not sure if this is better -> kinda risky since we're assuming that 'name' and 'type' is the same for all image files
      return updatedInfo;
    });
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
        value={placeInfo.name} // todo: autocapitalize first letter of each word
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

      {/* <View style={styles.multiple_floors_line_wrapper}>
        <Label text={'Are there multiple floors?'} />
        <Switch
          value={hasMultipleFloors}
          onValueChange={toggleMultipleFloorsState}
          style={styles.multiple_floors_switch}
        />
      </View> */}

      <View style={styles.photos_section_wrapper}>
        <Label text={'Photos'} wrapperStyle={styles.photos_section_label_wrapper} />
        <Text style={styles.photos_section_description_text}>
          Upload representative photos of the place (building exterior, popular indoor areas, etc.)
        </Text>

        <ImageInputList
          imageFiles={placeInfo.images}
          onAddImage={addImage}
          onDeleteImage={deleteImage}
          onReplaceImage={replaceImage}
        />
      </View>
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

  // multiple_floors_line_wrapper: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  //   marginHorizontal: 16,
  //   marginBottom: 24,
  //   // borderColor: 'red',
  //   // borderWidth: 1,
  // },
  // multiple_floors_switch: {
  //   marginLeft: 16,
  // },

  photos_section_wrapper: {
    marginBottom: 24,
  },
  photos_section_label_wrapper: {
    marginHorizontal: 16,
  },
  photos_section_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
    marginBottom: 12,
  },
});

// export default memo(PlaceMainInfo); // works but commenting out
export default PlaceMainInfo;
