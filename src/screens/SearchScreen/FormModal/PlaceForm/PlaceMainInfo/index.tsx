import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, ImageInput, Label, Text } from '@atoms';
import { TextField, ImageInputList } from '@molecules';
import CategorySelectionModal from './CategorySelectionModal';
import { BOTTOM_INSET, fontColors } from '@constants';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: work on onPressImage (change image or delete image)

interface PlaceMainInfoProps {
  placeInfo: any;
  setPlaceInfo: (prevInfo: any) => void;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showCategoryErrorMessage: boolean;
  setShowCategoryErrorMessage: any;
}

const PlaceMainInfo = ({
  placeInfo,
  setPlaceInfo,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage,
}: PlaceMainInfoProps) => {
  const [showCategorySelectionModal, setShowCategorySelectionModal] = useState<boolean>(false);

  // console.log('placeInfo.images:', JSON.stringify(placeInfo.images, null, 2));

  const toggleCategorySelectionModalVisibility = () => {
    setShowCategorySelectionModal((prevState) => !prevState);
  };

  // * use this code if user can only add one image
  // const addImage = (imageFile: any) => {
  //   // console.log('PlaceMainInfo addImage', JSON.stringify(imageFile, null, 2));
  //   setPlaceInfo((prevInfo) => {
  //     return { ...prevInfo, images: [imageFile] };
  //   });
  // };

  // const deleteImage = () => {
  //   // console.log('PlaceMainInfo deleteImage', imageUri);
  //   setPlaceInfo((prevInfo) => {
  //     return { ...prevInfo, images: [] };
  //   });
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
    // console.log('💋 PlaceMainInfo replaceImage', newImageFile);
    setPlaceInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo.images.findIndex((image) => image.uri === prevImageUri);
      updatedInfo.images[index] = newImageFile;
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
      <TextField
        labelText={'Place name'}
        placeholder={'New York Public Library - Bryant Park'}
        value={placeInfo.name} // todo: autocapitalize first letter of each word
        isRequiredField
        showErrorMessage={showNameErrorMessage}
        errorMessage={'Please enter a name for this place'}
        onChangeText={(text: string) => setPlaceInfo((prevInfo) => ({ ...prevInfo, name: text }))}
        onBlur={onBlurNameField}
        autoCapitalize={'words'}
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
          setPlace={setPlaceInfo}
          setShowCategoryErrorMessage={setShowCategoryErrorMessage}
        />
      )}

      <View style={styles.photos_section_wrapper}>
        <Label text={'Photo'} wrapperStyle={styles.photos_section_label_wrapper} />
        <Text style={styles.photos_section_description_text}>
          Upload representative photos of the place (building exterior, popular indoor areas, etc.)
        </Text>

        <ImageInputList
          imageFiles={placeInfo.images}
          maxNumberOfSelectableImages={3}
          onAddImages={addImage}
          onDeleteImage={deleteImage}
          onReplaceImage={replaceImage}
        />
        {/* <ImageInput
          imageUri={placeInfo.images[0]?.uri || ''}
          onAddImages={addImage}
          onDeleteImage={deleteImage}
          onReplaceImage={replaceImage}
        /> */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    //
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height
  },

  category_selection_and_error_message_wrapper: {
    marginBottom: 24,
  },
  category_selection_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  category_label_text_wrapper: {
    marginHorizontal: 16,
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
    // marginHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 5,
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
