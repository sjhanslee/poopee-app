import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler'; // * needed for android
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { Button, Label, Text } from '@atoms';
import { FormLocationItem, TextField } from '@molecules';
import { LocationInput } from '@types';
import { colors, fontColors, TEMP_COMMON_FLOORS } from '@constants';

// todo: add translations
// * created component in order to wrap draggable flatlist with gestureHandlerRootHOC (this component has FullscreenModal so can't do it here)

interface DraggableLocationItemsProps {
  floorCode: string;
  locations: LocationInput[];
  isNewFloor: boolean;
  showFloorCodeErrorMessage: boolean;
  showFloorTextField: boolean;
  onPressFloorButton: (selectedFloorCode: string) => void;
  onPressTypeFloor: () => void;
  onChangeFloorCode: (text: string) => void;
  onBlurFloorCodeField: () => void;
  onPressLocationItem: (locationImageUrl: string) => void;
  onPressDeleteLocation: (locationImageUrl: string) => void;
  onDragEndLocationItem: (updatedLocations: LocationInput[]) => void;
}

const DraggableLocationItems = gestureHandlerRootHOC(
  ({
    floorCode,
    locations,
    isNewFloor,
    showFloorCodeErrorMessage,
    showFloorTextField,
    onPressFloorButton,
    onPressTypeFloor,
    onChangeFloorCode,
    onBlurFloorCodeField,
    onPressLocationItem,
    onPressDeleteLocation,
    onDragEndLocationItem,
  }: DraggableLocationItemsProps) => {
    return (
      <DraggableFlatList
        // extraData={floorCode}
        ListHeaderComponent={() => {
          return (
            <>
              {isNewFloor && (
                <View
                // style={{ borderColor: 'red', borderWidth: 1 }}
                >
                  <Label
                    text={'Which floor?'}
                    isRequiredField
                    isRedText={showFloorCodeErrorMessage}
                    wrapperStyle={styles.floors_section_label}
                  />
                  {showFloorCodeErrorMessage && !showFloorTextField && (
                    <Text style={styles.error_message}>Please select floor</Text>
                  )}
                  <Text style={styles.floors_section_description_text}>
                    Select 'N/A' if the place only has a single floor
                  </Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.horizontal_scrollable_floor_buttons_content_wrapper}
                    style={[
                      styles.horizontal_scrollable_floor_buttons_wrapper,
                      { marginBottom: showFloorTextField ? 0 : 12 },
                    ]}
                  >
                    <Button
                      text={'Type floor'}
                      buttonType={'outlined'}
                      onPress={onPressTypeFloor}
                      buttonStyle={{ backgroundColor: showFloorTextField ? colors.PRIMARY : null }}
                    />
                    <Button
                      text={'N/A'}
                      onPress={() => onPressFloorButton('single_floor')}
                      buttonStyle={[
                        styles.floor_button_wrapper,
                        { backgroundColor: floorCode === 'single_floor' ? colors.PRIMARY : colors.GRAY_LINE_1 },
                      ]}
                    />
                    {TEMP_COMMON_FLOORS.map((commonFloor) => {
                      const { id, tempEngShortName } = commonFloor;
                      const isSelectedFloor = floorCode === id;
                      return (
                        <Button
                          key={id}
                          text={tempEngShortName}
                          onPress={() => onPressFloorButton(id)}
                          buttonStyle={[
                            styles.floor_button_wrapper,
                            { backgroundColor: isSelectedFloor ? colors.PRIMARY : colors.GRAY_LINE_1 },
                          ]}
                        />
                      );
                    })}
                  </ScrollView>
                  {showFloorTextField && (
                    <TextField
                      labelText={'Floor code'}
                      placeholder={'3F, LL, etc.'}
                      value={floorCode}
                      isRequiredField
                      showErrorMessage={showFloorCodeErrorMessage}
                      errorMessage={'required'}
                      // onChangeText={(text: string) => {
                      //   console.log('hello');
                      //   onChangeFloorCode(text);
                      // }}
                      onChangeText={onChangeFloorCode}
                      onBlur={onBlurFloorCodeField}
                      wrapperStyle={styles.text_field_wrapper}
                    />
                  )}
                </View>
              )}
              <Label text={'Locations'} wrapperStyle={styles.locations_section_label} />
            </>
          );
        }}
        keyExtractor={(item) => item.imageUrls[0] || item.description} // * locationImageUrl (if public_restroom, just use description, which is 'single_location')
        data={locations}
        renderItem={({ item, drag, getIndex, isActive }) => {
          const { description, imageUrls, restrooms } = item; // _id
          const locationImageUrl = imageUrls[0];
          return (
            <ScaleDecorator>
              <FormLocationItem
                description={description}
                imageUrl={locationImageUrl}
                restrooms={restrooms}
                isDisabled={isActive}
                onPress={() => onPressLocationItem(locationImageUrl)}
                onPressDelete={() => onPressDeleteLocation(locationImageUrl)}
                onLongPress={drag}
              />
            </ScaleDecorator>
          );
        }}
        ListEmptyComponent={() => {
          return <Label text={'No locations added'} wrapperStyle={styles.no_locations_label_wrapper} />;
        }}
        onDragEnd={({ data }) => onDragEndLocationItem(data)}
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        containerStyle={styles.vertical_scrollable_wrapper}
      />
    );
  },
);

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    flex: 1,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
    // borderColor: 'orange',
    // borderWidth: 1,
  },

  floors_section_label: {
    marginHorizontal: 16,
  },
  floors_section_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
  },
  error_message: {
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
  },
  horizontal_scrollable_floor_buttons_wrapper: {
    // flexGrow: 0,
    paddingVertical: 12,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  horizontal_scrollable_floor_buttons_content_wrapper: {
    paddingHorizontal: 12,
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  floor_button_wrapper: {
    height: 48,
    width: 48,
    marginHorizontal: 4,
    paddingVertical: 0,
    paddingHorizontal: 0,
    // borderRadius: 24,
    // backgroundColor: colors.GRAY_LINE_1,
  },
  text_field_wrapper: {
    marginHorizontal: 16,
    // borderColor: 'blue',
    // borderWidth: 1,
  },

  locations_section_label: {
    marginHorizontal: 16,
    marginBottom: 12,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  no_locations_label_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 200,
    // borderColor: 'red',
    // borderWidth: 5,
  },
});

export default DraggableLocationItems;
