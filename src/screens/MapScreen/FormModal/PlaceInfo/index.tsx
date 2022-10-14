import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Button, FeatureItem, FullscreenModal, Heading, Label, Text, TextField } from '@components';
import CategoryItem from './CategoryItem';
import { DEVICE_WIDTH, fontColors } from '@constants';

/*
  todo: decide whether to delete margin-related props from components (e.g. Labels) or to keep them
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
  placeInfo: any;
  setPlaceInfo: any;
  placeNameRef: any;
  placeCategoryIdRef: any;
  floorsDescriptionRef: any;
}

const PlaceInfo = ({
  placeInfo,
  setPlaceInfo,
  placeNameRef,
  placeCategoryIdRef,
  floorsDescriptionRef,
}: PlaceInfoProps) => {
  console.log('⭐️PlaceInfo:');
  const [isPlaceCategoryErrorMessageVisible, setIsPlaceCategoryErrorMessageVisible] = useState(false); // boolean
  const [isAdditionalChecklistModalVisible, setIsAdditionalChecklistModalVisible] = useState(false);

  const onPressPlaceCategory = (id: number) => {
    console.log('id:', id);
    // * selecting a category
    if (placeCategoryIdRef.current?.value !== id) {
      // setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, categoryId: id }));
      // * removing error message
      if (isPlaceCategoryErrorMessageVisible) {
        setIsPlaceCategoryErrorMessageVisible(false);
      }
    }
    // ! deselecting a category -> delete section if going to prevent user from deselecting
    else {
      setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, categoryId: 0 }));
      setIsPlaceCategoryErrorMessageVisible(true);
    }
  };
  // const onPressPlaceCategory = (id: number) => {
  //   console.log('id:', id);
  //   // * selecting a category
  //   if (placeInfo.categoryId !== id) {
  //     setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, categoryId: id }));
  //     // * removing error message
  //     if (isPlaceCategoryErrorMessageVisible) {
  //       setIsPlaceCategoryErrorMessageVisible(false);
  //     }
  //   }
  //   // ! deselecting a category -> delete section if going to prevent user from deselecting
  //   else {
  //     setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, categoryId: 0 }));
  //     setIsPlaceCategoryErrorMessageVisible(true);
  //   }
  // };

  const onPressCostStatus = (status: string) => {
    // * deselecting a status
    if (placeInfo.costStatus === status) {
      console.log('DESELECT');
      setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, costStatus: null }));
    }
    // * selecting a status
    else {
      setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, costStatus: status }));
    }
  };

  const onPressPlaceFacilities = (id: number) => {
    // * deselecting a facility
    if (placeInfo.facilities.includes(id)) {
      setPlaceInfo((prevPlaceInfo) => ({
        ...prevPlaceInfo,
        facilities: placeInfo.facilities.filter((facilityId: number) => facilityId !== id),
      }));
    }
    // * selecting a facility
    else {
      setPlaceInfo((prevPlaceInfo) => ({
        ...prevPlaceInfo,
        facilities: [...placeInfo.facilities, id],
      }));
    }
  };

  const onPressPlaceAmenities = (id: number) => {
    // * deselecting an amenity
    if (placeInfo.amenities.includes(id)) {
      setPlaceInfo((prevPlaceInfo) => ({
        ...prevPlaceInfo,
        amenities: placeInfo.amenities.filter((amenityId: number) => amenityId !== id),
      }));
    }
    // * selecting an amenity
    else {
      setPlaceInfo((prevPlaceInfo) => ({
        ...prevPlaceInfo,
        amenities: [...placeInfo.amenities, id],
      }));
    }
  };

  const onPressPlaceAccessibilityFeatures = (id: number) => {
    // * deselecting an accessibility feature
    if (placeInfo.accessibilityFeatures.includes(id)) {
      setPlaceInfo((prevPlaceInfo) => ({
        ...prevPlaceInfo,
        accessibilityFeatures: placeInfo.accessibilityFeatures.filter(
          (accessibilityFeature: number) => accessibilityFeature !== id,
        ),
      }));
    }
    // * selecting an accessibility feature
    else {
      setPlaceInfo((prevPlaceInfo) => ({
        ...prevPlaceInfo,
        accessibilityFeatures: [...placeInfo.accessibilityFeatures, id],
      }));
    }
  };

  const toggleAdditionalChecklistModalVisibility = () => {
    setIsAdditionalChecklistModalVisible(!isAdditionalChecklistModalVisible);
  };

  return (
    <ScrollView style={styles.vertical_scroll_view_wrapper}>
      <Heading title={'Place info'} />

      <TextField
        ref={placeNameRef}
        label={'Place name'}
        placeholder={'New York Public Library - Bryant Park'}
        isRequiredField
        errorMessage={'Please enter a name for this place'}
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
              isSelected={id === placeInfo.categoryId}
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
          value={placeInfo.hasMultipleFloors}
          onValueChange={() =>
            setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, hasMultipleFloors: !placeInfo.hasMultipleFloors }))
          }
          style={styles.multiple_floors_switch}
        />
      </View>
      {placeInfo.hasMultipleFloors && (
        <TextField ref={floorsDescriptionRef} label={'Floors'} placeholder={'B3~1F, 1MF, 2~11F'} />
      )}

      <Label title={'Cost to use restroom'} />
      <View style={styles.feature_items_wrapper}>
        <FeatureItem
          title={'Free'}
          isSelected={placeInfo.costStatus === 'free'}
          onPress={() => onPressCostStatus('free')}
        />
        <FeatureItem
          title={'Paid'}
          isSelected={placeInfo.costStatus === 'paid'}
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
                  isSelected={placeInfo.facilities.includes(id)}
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
                  isSelected={placeInfo.amenities.includes(id)}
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
                  isSelected={placeInfo.accessibilityFeatures.includes(id)}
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
