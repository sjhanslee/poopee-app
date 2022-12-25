import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, ImageInputList, IconButton, Label, Text } from '@components';
import { colors } from '@constants';

// todo: add option to add tags to each photo

type SharedRestroomInfoProps = {
  genderAndType: string;
  selectedRestroomInfo: any;
  setRestroomsInfo: any;
};

const SharedRestroomInfo = ({ genderAndType, selectedRestroomInfo, setRestroomsInfo }: SharedRestroomInfoProps) => {
  const gender = genderAndType.split('_')[0];
  // const restroomType = genderAndType.split('_')[1];

  const updateFixtureCount = (
    fixtureName: 'urinal' | 'toilet',
    fixtureType: 'standard' | 'accessible',
    amount: number,
  ) => {
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[genderAndType][fixtureName][`${fixtureType}Count`] =
        updatedInfo[genderAndType][fixtureName][`${fixtureType}Count`] + amount;
      return updatedInfo;
    });
  };

  const addImage = (imageFiles: any) => {
    // console.log('SharedRestroomInfo addImage', JSON.stringify(imageFiles, null, 2));
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[genderAndType].images.push(...imageFiles);
      return updatedInfo;
    });
  };

  const deleteImage = (imageUri: string) => {
    // console.log('SharedRestroomInfo deleteImage', JSON.stringify(imageUri, null, 2));
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[genderAndType].images = updatedInfo[genderAndType].images.filter((image) => image.uri !== imageUri);
      return updatedInfo;
    });
  };

  const replaceImage = (prevImageUri: string, newImageFile: any) => {
    // console.log('SharedRestroomInfo replaceImage', newImageFile);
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

      <View style={styles.fixtures_section_wrapper}>
        <Label text={'Number of fixtures'} wrapperStyle={styles.label_wrapper} />

        {gender !== 'female' && (
          <View style={[styles.fixture_row_wrapper, styles.urinal_row_wrapper]}>
            <Label text={'Urinals'} wrapperStyle={styles.fixture_name_text} />
            <View style={styles.counter_wrapper}>
              <IconButton
                icon={'remove'}
                isDisabled={selectedRestroomInfo.urinal.standardCount === 0}
                onPress={() => updateFixtureCount('urinal', 'standard', -1)}
              />
              <Text style={styles.count_text}>{selectedRestroomInfo.urinal.standardCount}</Text>
              <IconButton
                icon={'add'}
                isDisabled={selectedRestroomInfo.urinal.standardCount === 10}
                onPress={() => updateFixtureCount('urinal', 'standard', 1)}
              />
            </View>
          </View>
        )}

        <Label text={'Toilets'} wrapperStyle={styles.label_wrapper} />
        <View style={styles.standard_and_accessible_toilet_wrapper}>
          <View style={[styles.fixture_row_wrapper, styles.standard_toilet_row_wrapper]}>
            <Label text={'Standard'} wrapperStyle={styles.fixture_name_text} />
            <View style={styles.counter_wrapper}>
              <IconButton
                icon={'remove'}
                isDisabled={selectedRestroomInfo.toilet.standardCount === 0}
                onPress={() => updateFixtureCount('toilet', 'standard', -1)}
              />
              <Text style={styles.count_text}>{selectedRestroomInfo.toilet.standardCount}</Text>
              <IconButton
                icon={'add'}
                isDisabled={selectedRestroomInfo.toilet.standardCount === 10}
                onPress={() => updateFixtureCount('toilet', 'standard', 1)}
              />
            </View>
          </View>
          <View style={styles.fixture_row_wrapper}>
            <Label text={'Accessible'} wrapperStyle={styles.fixture_name_text} />
            <View style={styles.counter_wrapper}>
              <IconButton
                icon={'remove'}
                isDisabled={selectedRestroomInfo.toilet.accessibleCount === 0}
                onPress={() => updateFixtureCount('toilet', 'accessible', -1)}
              />
              <Text style={styles.count_text}>{selectedRestroomInfo.toilet.accessibleCount}</Text>
              <IconButton
                icon={'add'}
                isDisabled={selectedRestroomInfo.toilet.accessibleCount === 10}
                onPress={() => updateFixtureCount('toilet', 'accessible', 1)}
              />
            </View>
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

  fixtures_section_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  // ! need better variable name
  label_wrapper: {
    marginBottom: 12,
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
  fixture_row_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'green',
    // borderWidth: 1,
  },
  fixture_name_text: {
    flex: 1,
  },
  counter_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  count_text: {
    marginHorizontal: 16,
    width: 30,
    textAlign: 'center',
    // borderColor: 'red',
    // borderWidth: 1,
  },

  add_more_details_button: {
    alignSelf: 'flex-start',
  },
});

export default SharedRestroomInfo;
