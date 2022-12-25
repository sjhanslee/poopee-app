import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { Button, ImageInputList, IconButton, Label, Text } from '@components';
import { colors } from '@constants';

// todo: add option to add tags to each photo

type PrivateRestroomInfoProps = {
  genderAndType: string;
  selectedRestroomInfo: any;
  setRestroomsInfo: any;
};

const PrivateRestroomInfo = ({ genderAndType, selectedRestroomInfo, setRestroomsInfo }: PrivateRestroomInfoProps) => {
  const gender = genderAndType.split('_')[0];

  const updateRoomCount = (amount: number) => {
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[genderAndType].roomCount = updatedInfo[genderAndType].roomCount + amount;
      return updatedInfo;
    });
  };

  const toggleFixtureState = (fixtureName: 'urinal' | 'toilet', fixtureType: 'standard' | 'accessible') => {
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const capitalizedFixtureName = fixtureName.charAt(0).toUpperCase() + fixtureName.slice(1);
      const capitalizedFixtureType = fixtureType.charAt(0).toUpperCase() + fixtureType.slice(1);
      updatedInfo[genderAndType][fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`] =
        !updatedInfo[genderAndType][fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`];
      return updatedInfo;
    });
  };

  const addImage = (imageFiles: any) => {
    // console.log('PrivateRestroomInfo addImage', JSON.stringify(imageFiles, null, 2));
    setRestroomsInfo((prevInfo) => {
      return {
        ...prevInfo,
        [genderAndType]: { ...prevInfo[genderAndType], images: [...prevInfo[genderAndType].images, ...imageFiles] },
      };
      // const updatedInfo = { ...prevInfo };
      // updatedInfo[genderAndType].images.push(...imageFiles);
      // return updatedInfo;
    });
  };

  const deleteImage = (imageUri: string) => {
    // console.log('PrivateRestroomInfo deleteImage', JSON.stringify(imageUri, null, 2));
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[genderAndType].images = updatedInfo[genderAndType].images.filter((image) => image.uri !== imageUri);
      return updatedInfo;
    });
  };

  const replaceImage = (prevImageUri: string, newImageFile: any) => {
    // console.log('PrivateRestroomInfo replaceImage', newImageFile);
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo[genderAndType].images.findIndex((image) => image.uri === prevImageUri);
      // console.log('💋💋💋 index:', index);
      // console.log('💋💋💋 1️⃣', prevInfo[genderAndType].images[0].uri);
      updatedInfo[genderAndType].images[index] = newImageFile;
      // console.log('💋💋💋 2️⃣', updatedInfo[genderAndType].images[0].uri);
      // updatedInfo[genderAndType].images[index].uri = newImageFile.uri; // ! not sure if this is better -> kinda risky since we're assuming that 'name' and 'type' is the same for all image files
      return updatedInfo;
    });
  };

  return (
    <View>
      <View style={styles.photos_section_wrapper}>
        <Label text={'Photos'} wrapperStyle={styles.photos_section_label_wrapper} />
        <Text style={styles.photos_section_description_text}>
          Upload photos such as the restroom interior, toilets, urinals, sinks, and other notable amenities
        </Text>

        <ImageInputList
          imageFiles={selectedRestroomInfo.images}
          onAddImage={addImage}
          onDeleteImage={deleteImage}
          onReplaceImage={replaceImage}
        />
      </View>

      <View style={styles.rooms_section_wrapper}>
        <View style={styles.row_wrapper}>
          <Label text={'Number of rooms'} wrapperStyle={styles.row_label_wrapper} />
          <View style={styles.counter_wrapper}>
            <IconButton
              icon={'remove'}
              isDisabled={selectedRestroomInfo.roomCount === 1}
              onPress={() => updateRoomCount(-1)}
            />
            <Text style={styles.count_text}>{selectedRestroomInfo.roomCount}</Text>
            <IconButton
              icon={'add'}
              isDisabled={selectedRestroomInfo.roomCount === 10}
              onPress={() => updateRoomCount(1)}
            />
          </View>
        </View>
      </View>

      <View style={styles.fixtures_section_wrapper}>
        <Label text={'Fixtures Info'} wrapperStyle={styles.label_wrapper} />

        {gender !== 'female' && (
          <View style={[styles.row_wrapper, styles.urinal_row_wrapper]}>
            <Label text={'Urinals'} wrapperStyle={styles.row_label_wrapper} />
            <Switch
              value={selectedRestroomInfo.urinal.hasStandardUrinal}
              onValueChange={() => toggleFixtureState('urinal', 'standard')}
            />
          </View>
        )}
        <Label text={'Toilets'} wrapperStyle={styles.label_wrapper} />
        <View style={styles.standard_and_accessible_toilet_wrapper}>
          <View style={[styles.row_wrapper, styles.standard_toilet_row_wrapper]}>
            <Label text={'Standard'} wrapperStyle={styles.row_label_wrapper} />
            <Switch
              value={selectedRestroomInfo.toilet.hasStandardToilet}
              onValueChange={() => toggleFixtureState('toilet', 'standard')}
            />
          </View>
          <View style={styles.row_wrapper}>
            <Label text={'Accessible'} wrapperStyle={styles.row_label_wrapper} />
            <Switch
              value={selectedRestroomInfo.toilet.hasAccessibleToilet}
              onValueChange={() => toggleFixtureState('toilet', 'accessible')}
            />
          </View>
        </View>
      </View>

      <Button
        text={'Add more details'}
        iconLeft={'add'}
        buttonType={'text'}
        buttonStyle={styles.add_more_details_button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  photos_section_wrapper: {
    marginBottom: 24,
    // borderColor: 'orange',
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

  rooms_section_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  counter_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  count_text: {
    marginHorizontal: 16,
    width: 30,
    textAlign: 'center',
  },

  fixtures_section_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  // ! need better variable name
  label_wrapper: {
    marginBottom: 12,
  },
  row_label_wrapper: {
    flex: 1,
  },
  row_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  urinal_row_wrapper: {
    marginBottom: 24,
  },
  standard_and_accessible_toilet_wrapper: {
    paddingLeft: 16,
    borderLeftColor: colors.GRAY_LINE_1,
    borderLeftWidth: 1,
  },
  standard_toilet_row_wrapper: {
    marginBottom: 16,
  },

  add_more_details_button: {
    alignSelf: 'flex-start',
  },
});

export default PrivateRestroomInfo;
