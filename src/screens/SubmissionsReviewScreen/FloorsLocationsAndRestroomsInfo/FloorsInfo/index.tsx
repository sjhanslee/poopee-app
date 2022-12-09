import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Label, OverlayModal, RequiredTextField } from '@components';
import { BOTTOM_INSET } from '@constants';
// import MultiFloorPlaceModal from '../../MultiFloorPlaceModal';

type FloorsInfoProps = {
  floors: any;
  setFloors: any;
  togglePlaceModalVisibility: () => void;
};

const FloorsInfo = ({ floors, setFloors, togglePlaceModalVisibility }: FloorsInfoProps) => {
  console.log('FloorsInfo:');
  const [newFloorFullName, setNewFloorFullName] = useState('');
  const [newFloorShortName, setNewFloorShortName] = useState('');
  const [showAddNewFloorModal, setShowAddNewFloorModal] = useState(false);
  // const [showMultiFloorPlaceModal, setShowMultiFloorPlaceModal] = useState(false);

  const toggleAddNewFloorModalVisibility = () => {
    setShowAddNewFloorModal((prevState) => !prevState);
  };

  // const toggleMultiFloorPlaceModalVisibility = () => {
  //   setShowMultiFloorPlaceModal((prevState) => !prevState);
  // };

  const addNewFloor = () => {
    setFloors((prevFloors) => {
      return [
        ...prevFloors,
        {
          shortName: newFloorShortName, // ! change to floorCode
          longName: newFloorFullName, // ! change to floorCode
          floorMapImageUrl: '',
          locations: [],
        },
      ];
    });
  };

  // * when pressing 'Add' in OverlayModal
  const onPressAdd = () => {
    addNewFloor();
    toggleAddNewFloorModalVisibility();
    setNewFloorFullName('');
    setNewFloorShortName('');
  };

  return (
    <View style={styles.floors_info_wrapper}>
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_elevation_content_wrapper}
        style={styles.vertical_scrollable_elevation_wrapper}
      >
        {floors.map((floor) => {
          const { shortName } = floor; // ! change to floorCode
          return (
            <View
              key={shortName} // ! change to floorCode
              style={{
                flexDirection: 'row',
                borderColor: 'black',
                borderWidth: 1,
              }}
            >
              <Label
                text={shortName} // ! change to floorCode
                textType={'label_large'}
              />
              <View style={{ flex: 1, borderColor: 'green', borderWidth: 1 }}>
                <Button
                  text={'Add info'}
                  iconRight={'chevron_right'}
                  buttonType={'text'}
                  onPress={togglePlaceModalVisibility}
                  // onPress={toggleMultiFloorPlaceModalVisibility}
                  buttonStyle={{ alignSelf: 'flex-end' }}
                />
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.bottom_content_wrapper}>
        <Button
          text={'Add a floor'}
          buttonType={'outlined'}
          onPress={toggleAddNewFloorModalVisibility}
          buttonStyle={styles.add_a_floor_button}
        />
      </View>

      {showAddNewFloorModal && (
        <OverlayModal title={'New Floor'} isVisible={showAddNewFloorModal} onClose={toggleAddNewFloorModalVisibility}>
          <RequiredTextField
            labelText={'Floor full name'}
            errorMessage={'required'}
            value={newFloorFullName}
            placeholder={'Third Floor, Lower Level, etc.'}
            onChangeText={setNewFloorFullName}
          />
          <RequiredTextField
            labelText={'Floor short name'}
            errorMessage={'required'}
            value={newFloorShortName}
            placeholder={'3F, LL, etc.'}
            onChangeText={setNewFloorShortName}
          />
          <Button
            text={'Add'}
            buttonShapeType={'rounded_corners'}
            isDisabled={!(newFloorFullName && newFloorShortName)}
            onPress={onPressAdd}
            buttonStyle={{ marginHorizontal: 16, marginBottom: 24 }}
          />
        </OverlayModal>
      )}

      {/* {showMultiFloorPlaceModal && (
        <MultiFloorPlaceModal
          isVisible={showMultiFloorPlaceModal}
          onClose={toggleMultiFloorPlaceModalVisibility}
          setFloors={setFloors}
        />
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  floors_info_wrapper: {
    flex: 1,
    // borderColor: 'orange',
    // borderWidth: 5,
  },

  vertical_scrollable_elevation_wrapper: {
    borderColor: 'red',
    borderWidth: 1,
  },
  vertical_scrollable_elevation_content_wrapper: {
    paddingTop: 24,
    // paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height
    // borderColor: 'blue',
    // borderWidth: 5,
  },

  bottom_content_wrapper: {
    // flex: 1,
    paddingBottom: BOTTOM_INSET + 51 + 40, // 51 is height of TwoButtons
    borderColor: 'green',
    borderWidth: 1,
  },
  add_a_floor_button: {
    alignSelf: 'center',
  },
});

export default FloorsInfo;
