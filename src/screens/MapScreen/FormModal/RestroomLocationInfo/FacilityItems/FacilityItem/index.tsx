import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, IconButton, Label, Text } from '@components';
import { colors, fontColors } from '@constants';

interface FacilityItemProps {
  gender: 'mens' | 'womens' | 'unisex';
  category: 'public' | 'private';
  isSelected: boolean;
  onPress: any;
}

const FacilityItem = ({ gender, category, isSelected, onPress }: FacilityItemProps) => {
  const [showDetails, setShowDetails] = useState<boolean>(false);
  console.log('FacilityItem', gender, category, isSelected);

  const getGenderText = () => {
    switch (gender) {
      case 'mens':
        return "Men's";
      case 'womens':
        return "Women's";
      case 'unisex':
        return 'Unisex';
      default: // do nothing
        break;
    }
  };

  const toggleDetailsVisibility = () => {
    setShowDetails((prevState) => !prevState);
  };

  // const toggleDetailsVisibility = useCallback(() => {
  //   setShowDetails((prevState) => !prevState);
  // }, [showDetails]);

  // useEffect(() => {
  //   if (!isSelected) {
  //     console.log('🙂UNSELECTED');
  //     toggleDetailsVisibility();
  //   } else {
  //     console.log('❌ELSE');
  //   }
  // }, [isSelected, toggleDetailsVisibility]);

  return (
    <View style={styles.restroom_facility_item_wrapper}>
      <View style={styles.restroom_facility_button_wrapper}>
        <Pressable
          onPress={onPress}
          style={[
            styles.restroom_facility_button,
            { backgroundColor: isSelected ? colors.PRIMARY : colors.LIGHT_GRAY },
          ]}
        >
          <Text type={'heading_small'} style={[styles.restroom_facility_gender_text, styles[`text_${gender}`]]}>
            {getGenderText()}
          </Text>
          {/* <Text>{category}</Text> */}
          <Text type={'heading_small'}>{category}</Text>
          {/* <Text type={'heading_small'}>{category} restroom</Text> */}
        </Pressable>
        <View style={styles.add_details_button_wrapper}>
          <Button
            title={'Add details'}
            buttonType={'text'}
            iconRight={showDetails ? 'chevron_up' : 'chevron_down'}
            isDisabled={!isSelected}
            onPress={toggleDetailsVisibility}
            buttonStyle={isSelected ? styles.add_details_button_active : styles.add_details_button_disabled}
          />
        </View>
      </View>
      {isSelected && showDetails && (
        <View style={styles.restroom_facility_details_wrapper}>
          <Label title={'Number of fixtures'} marginTop={24} />
          <View style={styles.number_of_fixtures_wrapper}>
            <View style={[styles.fixture_line_wrapper, styles.urinals_wrapper]}>
              <Text type={'label'} style={styles.fixture_name_text}>
                Urinals
              </Text>
              <View style={styles.fixture_counter_wrapper}>
                <IconButton icon={'remove'} />
                <Text style={styles.fixture_count_text}>0</Text>
                <IconButton icon={'add'} />
              </View>
            </View>

            <Text type={'label'} style={styles.fixture_name_text}>
              Toilets
            </Text>
            <View style={styles.standard_and_accessible_toilets_count_wrapper}>
              <View style={[styles.fixture_line_wrapper, styles.standard_toilet_line_wrapper]}>
                <Text style={styles.fixture_name_text}>Standard</Text>
                <View style={styles.fixture_counter_wrapper}>
                  <IconButton icon={'remove'} />
                  <Text style={styles.fixture_count_text}>0</Text>
                  <IconButton icon={'add'} />
                </View>
              </View>
              <View style={styles.fixture_line_wrapper}>
                <Text style={styles.fixture_name_text}>Accessible</Text>
                <View style={styles.fixture_counter_wrapper}>
                  <IconButton icon={'remove'} />
                  <Text style={styles.fixture_count_text}>0</Text>
                  <IconButton icon={'add'} />
                </View>
              </View>
            </View>
          </View>
          <Button
            title={'Add more details'}
            iconLeft={'add'}
            buttonShapeType={'rounded'}
            buttonType={'text'}
            buttonStyle={styles.add_more_details_button}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  restroom_facility_item_wrapper: {
    marginBottom: 8,
    // borderColor: 'orange',
    // borderWidth: 3,
  },
  restroom_facility_button_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  restroom_facility_button: {
    flex: 1,
    flexDirection: 'row',
    alignSelf: 'flex-start',
    // marginRight: 16,
    padding: 16,
    borderColor: colors.GRAY_LINE_1,
    borderWidth: 1,
  },
  restroom_facility_gender_text: {
    marginRight: 4,
  },
  text_mens: {
    color: fontColors.BLUE,
  },
  text_womens: {
    color: fontColors.DANGER,
  },
  text_unisex: {
    color: fontColors.PURPLE,
  },
  add_details_button_wrapper: {
    // borderColor: 'green',
    // borderWidth: 5,
  },
  add_details_button_active: {
    // borderColor: 'red',
    // borderWidth: 1,
  },
  add_details_button_disabled: {
    opacity: 0,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  restroom_facility_details_wrapper: {
    // borderColor: 'black',
    // borderWidth: 2,
  },
  number_of_fixtures_wrapper: {
    marginBottom: 32,
    marginHorizontal: 16,
    borderLeftColor: colors.GRAY_LINE_1,
    borderLeftWidth: 1,
  },
  fixture_line_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  urinals_wrapper: {
    marginBottom: 24,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  standard_toilet_line_wrapper: {
    marginBottom: 16,
    // borderColor: 'pink',
    // borderWidth: 1,
  },
  standard_and_accessible_toilets_count_wrapper: {
    marginTop: 16,
    marginLeft: 16,
    borderLeftColor: colors.GRAY_LINE_1,
    borderLeftWidth: 1,
  },
  fixture_name_text: {
    flex: 1,
    marginLeft: 16,
  },
  fixture_counter_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: 'green',
    borderWidth: 1,
  },
  icon_subtract: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 24,
    width: 24,
    borderColor: 'black',
    borderWidth: 1,
  },
  fixture_count_text: {
    marginHorizontal: 32,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  icon_add: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 24,
    width: 24,
    borderColor: 'black',
    borderWidth: 1,
  },
  add_more_details_button: {
    alignSelf: 'flex-start',
    marginBottom: 24,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
});

export default FacilityItem;
