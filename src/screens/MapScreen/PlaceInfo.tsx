import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Button, CategoryItem, FeatureItem, FullscreenModal, Heading, Label, Text, TextField } from '@components';
import { DEVICE_WIDTH, fontColors } from '@constants';

/*
  todo:
  - decide whether to delete margin-related props from components (e.g. Labels) or to keep them
*/

const TEMP_PLACE_CATEGORIES = [
  { id: 1, title: 'Public', imageUrl: '' },
  { id: 2, title: 'Food & Drink', imageUrl: '' },
  { id: 3, title: 'Shopping', imageUrl: '' },
  { id: 4, title: 'Transportation', imageUrl: '' },
  { id: 5, title: 'Arts & Entertainment', imageUrl: '' },
  { id: 6, title: 'Other', imageUrl: '' },
];

const TEMP_PLACE_FACILITIES = [
  { id: 1, title: 'Elevator', imageUrl: '' },
  { id: 2, title: 'Parking', imageUrl: '' },
];

const TEMP_PLACE_AMENITIES = [
  { id: 1, title: 'Drinking fountain', imageUrl: '' },
  { id: 2, title: 'Emergency call box', imageUrl: '' },
  { id: 3, title: 'Communal sink', imageUrl: '' },
  { id: 4, title: 'Bench', imageUrl: '' },
];

const TEMP_PLACE_ACCESSIBILITY_FEATURES = [
  { id: 1, title: 'Accessible entrance', imageUrl: '' },
  { id: 2, title: 'Accessible parking', imageUrl: '' },
  { id: 3, title: 'Accessible showers', imageUrl: '' },
  { id: 4, title: 'Braille signage', imageUrl: '' },
];

interface PlaceInfoProps {
  formData: any;
  setFormData: any;
}

const PlaceInfo = ({ formData, setFormData }: PlaceInfoProps) => {
  console.log('⭐️PlaceInfo:');
  const [isPlaceNameErrorMessageVisible, setIsPlaceNameErrorMessageVisible] = useState(false); // boolean
  const [isPlaceCategoryErrorMessageVisible, setIsPlaceCategoryErrorMessageVisible] = useState(false); // boolean
  const [isAdditionalChecklistModalVisible, setIsAdditionalChecklistModalVisible] = useState(false);

  const onBlurPlaceNameField = () => {
    if (!formData.placeName) {
      setIsPlaceNameErrorMessageVisible(true);
    } else {
      setIsPlaceNameErrorMessageVisible(false);
    }
  };

  const onPressPlaceCategory = (id: number) => {
    console.log('id:', id);
    // * selecting a category
    if (formData.placeCategoryId !== id) {
      setFormData({ ...formData, placeCategoryId: id });
      // * removing error message
      if (isPlaceCategoryErrorMessageVisible) {
        setIsPlaceCategoryErrorMessageVisible(false);
      }
    }
    // ! deselecting a category -> delete section if going to prevent user from deselecting
    else {
      setFormData({ ...formData, placeCategoryId: 0 });
      setIsPlaceCategoryErrorMessageVisible(true);
    }
  };

  const onPressCostStatus = (status: string) => {
    // * deselecting a status
    if (formData.costStatus === status) {
      console.log('DESELECT');
      setFormData({ ...formData, costStatus: null });
    }
    // * selecting a status
    else {
      setFormData({ ...formData, costStatus: status });
    }
  };

  const onPressPlaceFacilities = (id: number) => {
    // * deselecting a facility
    if (formData.placeFacilities.includes(id)) {
      setFormData({
        ...formData,
        placeFacilities: formData.placeFacilities.filter((facilityId: number) => facilityId !== id),
      });
    }
    // * selecting a facility
    else {
      setFormData({
        ...formData,
        placeFacilities: [...formData.placeFacilities, id],
      });
    }
  };

  const onPressPlaceAmenities = (id: number) => {
    // * deselecting an amenity
    if (formData.placeAmenities.includes(id)) {
      setFormData({
        ...formData,
        placeAmenities: formData.placeAmenities.filter((amenityId: number) => amenityId !== id),
      });
    }
    // * selecting an amenity
    else {
      setFormData({
        ...formData,
        placeAmenities: [...formData.placeAmenities, id],
      });
    }
  };

  const onPressPlaceAccessibilityFeatures = (id: number) => {
    // * deselecting an accessibility feature
    if (formData.placeAccessibilityFeatures.includes(id)) {
      setFormData({
        ...formData,
        placeAccessibilityFeatures: formData.placeAccessibilityFeatures.filter(
          (accessibilityFeature: number) => accessibilityFeature !== id,
        ),
      });
    }
    // * selecting an accessibility feature
    else {
      setFormData({
        ...formData,
        placeAccessibilityFeatures: [...formData.placeAccessibilityFeatures, id],
      });
    }
  };

  const toggleAdditionalChecklistModalVisibility = () => {
    setIsAdditionalChecklistModalVisible(!isAdditionalChecklistModalVisible);
  };

  return (
    <ScrollView style={styles.vertical_scroll_view_wrapper}>
      <Heading title={'Place info'} />

      <TextField
        label={'Place name'}
        labelType={isPlaceNameErrorMessageVisible ? 'label_red' : 'label'}
        isRequiredField
        placeholder={'New York Public Library - Bryant Park'}
        value={formData.placeName}
        showErrorMessage={isPlaceNameErrorMessageVisible}
        errorMessage={'Please enter a name for this place'}
        onChangeText={(text: string) => setFormData({ ...formData, placeName: text })}
        onBlur={onBlurPlaceNameField}
      />

      <Label
        title={'Place category'}
        textType={isPlaceCategoryErrorMessageVisible ? 'label_red' : 'label'}
        isRequiredField
        marginBottom={0} // marginBottom={12}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_place_categories_scroll_view_content_wrapper}
        style={styles.horizontal_place_categories_scroll_view_wrapper}
      >
        {TEMP_PLACE_CATEGORIES.map((category) => {
          const { id, title } = category;
          return (
            <CategoryItem
              key={id}
              title={title}
              isSelected={id === formData.placeCategoryId}
              onPress={() => onPressPlaceCategory(id)}
            />
          );
        })}
      </ScrollView>
      <Text style={styles.place_category_error_message}>
        {isPlaceCategoryErrorMessageVisible ? 'Please select a category for this place' : ''}
      </Text>

      <View style={styles.multiple_floors_line_wrapper}>
        <Label title={'Are there multiple floors?'} marginBottom={0} />
        <Switch
          value={formData.hasMultipleFloors}
          onValueChange={() => setFormData({ ...formData, hasMultipleFloors: !formData.hasMultipleFloors })}
          style={styles.multiple_floors_switch}
        />
      </View>
      {formData.hasMultipleFloors && (
        <TextField
          label={'Floors'}
          placeholder={'B3~1F, 1MF, 2~11F'}
          value={formData.floorsDescription}
          onChangeText={(text: string) => setFormData({ ...formData, floorsDescription: text })}
        />
      )}

      <Label title={'Cost to use restroom'} />
      <View style={styles.feature_items_wrapper}>
        <FeatureItem
          title={'Free'}
          isSelected={formData.costStatus === 'free'}
          onPress={() => onPressCostStatus('free')}
        />
        <FeatureItem
          title={'Paid'}
          isSelected={formData.costStatus === 'paid'}
          onPress={() => onPressCostStatus('paid')}
        />
      </View>

      <Button
        title={'Additional checklist'}
        iconLeft={'add'}
        buttonType={'text'}
        onPress={toggleAdditionalChecklistModalVisibility}
        buttonStyle={styles.additional_button}
      />

      <FullscreenModal
        topBarTitle={'Additional Checklist'}
        isVisible={isAdditionalChecklistModalVisible}
        hideModal={toggleAdditionalChecklistModalVisibility}
      >
        <ScrollView style={styles.additional_checklist_modal_wrapper}>
          <Heading title={'Select all that apply'} />
          <Label title={'Facilities'} />
          <View style={styles.feature_items_wrapper}>
            {TEMP_PLACE_FACILITIES.map((facility) => {
              const { id, title } = facility;
              return (
                <FeatureItem
                  key={id}
                  title={title}
                  isSelected={formData.placeFacilities.includes(id)}
                  onPress={() => onPressPlaceFacilities(id)}
                />
              );
            })}
          </View>

          <Label title={'Amenities'} marginTop={40} />
          <View style={styles.feature_items_wrapper}>
            {TEMP_PLACE_AMENITIES.map((amenity) => {
              const { id, title } = amenity;
              return (
                <FeatureItem
                  key={id}
                  title={title}
                  isSelected={formData.placeAmenities.includes(id)}
                  onPress={() => onPressPlaceAmenities(id)}
                />
              );
            })}
          </View>

          <Label title={'Accessibility'} marginTop={40} />
          <View style={styles.feature_items_wrapper}>
            {TEMP_PLACE_ACCESSIBILITY_FEATURES.map((feature) => {
              const { id, title } = feature;
              return (
                <FeatureItem
                  key={id}
                  title={title}
                  isSelected={formData.placeAccessibilityFeatures.includes(id)}
                  onPress={() => onPressPlaceAccessibilityFeatures(id)}
                />
              );
            })}
          </View>
        </ScrollView>
      </FullscreenModal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scroll_view_wrapper: {
    width: DEVICE_WIDTH,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  horizontal_place_categories_scroll_view_wrapper: {
    flexGrow: 0, // ! not sure if best solution
    backgroundColor: 'orange',
  },
  horizontal_place_categories_scroll_view_content_wrapper: {
    paddingHorizontal: 16, // ! change to 10 if there's too much white space (adds up to 16 with circular image having marginHorizontal of 6 (10 + 6 = 16))
    backgroundColor: 'pink',
    // borderColor: 'black',
    // borderWidth: 5,
  },
  place_category_error_message: {
    height: 36, // in order to keep consistent bottom margin of 40 from bottom border of form field
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  multiple_floors_line_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    borderColor: 'green',
    borderWidth: 1,
  },
  multiple_floors_switch: {
    marginRight: 16,
    borderColor: 'red',
    borderWidth: 1,
  },
  feature_items_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  additional_button: {
    alignSelf: 'flex-start',
    marginTop: 32,
    marginBottom: 24,
    // marginHorizontal: 16,
  },
  additional_checklist_modal_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
    // backgroundColor: 'green',
  },
});

export default PlaceInfo;
