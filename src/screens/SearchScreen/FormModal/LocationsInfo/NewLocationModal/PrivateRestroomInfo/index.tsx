import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { Button, IconButton, Label, Text } from '@components';
import { colors } from '@constants';

type PrivateRestroomInfoProps = {
  restroomGenderAndType: string;
  restroomsInfo: any;
  setRestroomsInfo: any;
};

const PrivateRestroomInfo = ({ restroomGenderAndType, restroomsInfo, setRestroomsInfo }: PrivateRestroomInfoProps) => {
  const gender = restroomGenderAndType.split('_')[0];

  const updateRoomCount = (amount: number) => {
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[restroomGenderAndType].roomCount = updatedInfo[restroomGenderAndType].roomCount + amount;
      return updatedInfo;
    });
  };

  const toggleFixtureState = (fixtureName: 'urinal' | 'toilet', fixtureType: 'standard' | 'accessible') => {
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const capitalizedFixtureName = fixtureName.charAt(0).toUpperCase() + fixtureName.slice(1);
      const capitalizedFixtureType = fixtureType.charAt(0).toUpperCase() + fixtureType.slice(1);
      updatedInfo[restroomGenderAndType][fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`] =
        !updatedInfo[restroomGenderAndType][fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`];
      return updatedInfo;
    });
  };

  return (
    <View>
      <View style={styles.photos_section_wrapper}>
        <Label text={'Photos'} />
        <Text style={styles.photos_section_description_text}>
          Upload photos such as the restroom interior, toilets, urinals, sinks, and other notable amenities
        </Text>
        <View style={styles.photos_wrapper}>
          <View style={styles.photo_wrapper}>
            <Text>add photo</Text>
          </View>
        </View>
      </View>

      <View style={styles.rooms_section_wrapper}>
        <View style={styles.row_wrapper}>
          <Label text={'Number of rooms'} wrapperStyle={styles.row_label_wrapper} />
          <View style={styles.counter_wrapper}>
            <IconButton
              icon={'remove'}
              isDisabled={restroomsInfo[restroomGenderAndType].roomCount === 0}
              onPress={() => updateRoomCount(-1)}
            />
            <Text style={styles.count_text}>{restroomsInfo[restroomGenderAndType].roomCount}</Text>
            <IconButton
              icon={'add'}
              isDisabled={restroomsInfo[restroomGenderAndType].roomCount === 10}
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
              value={restroomsInfo[restroomGenderAndType].urinal.hasStandardUrinal}
              onValueChange={() => toggleFixtureState('urinal', 'standard')}
            />
          </View>
        )}
        <Label text={'Toilets'} wrapperStyle={styles.label_wrapper} />
        <View style={styles.standard_and_accessible_toilet_wrapper}>
          <View style={[styles.row_wrapper, styles.standard_toilet_row_wrapper]}>
            <Label text={'Standard'} wrapperStyle={styles.row_label_wrapper} />
            <Switch
              value={restroomsInfo[restroomGenderAndType].toilet.hasStandardToilet}
              onValueChange={() => toggleFixtureState('toilet', 'standard')}
            />
          </View>
          <View style={styles.row_wrapper}>
            <Label text={'Accessible'} wrapperStyle={styles.row_label_wrapper} />
            <Switch
              value={restroomsInfo[restroomGenderAndType].toilet.hasAccessibleToilet}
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
    marginHorizontal: 16,
    marginBottom: 24,
    // borderColor: 'orange',
    // borderWidth: 5,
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
    padding: 16,
    backgroundColor: colors.LIGHT_GRAY, // ! color too dark
    borderRadius: 10,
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
