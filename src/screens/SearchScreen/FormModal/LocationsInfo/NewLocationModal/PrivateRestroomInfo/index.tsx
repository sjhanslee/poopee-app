import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { IconButton, Label, Text } from '@components';
import { colors } from '@constants';

type PrivateRestroomInfoProps = {
  restroomGenderAndType: string;
};

const PrivateRestroomInfo = ({ restroomGenderAndType }: PrivateRestroomInfoProps) => {
  console.log('PrivateRestroomInfo:', restroomGenderAndType);
  // console.log('restroomGenderAndType:', restroomGenderAndType);

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
    >
      <View style={styles.fixtures_section_wrapper}>
        <Label text={'Number of fixtures'} wrapperStyle={{ marginBottom: 12 }} />

        <View style={[styles.fixture_row_wrapper, { marginBottom: 24 }]}>
          <Label text={'Urinals'} wrapperStyle={styles.fixture_name_text} />
          <View style={styles.counter_wrapper}>
            <IconButton icon={'remove'} />
            <Text style={styles.count_text}>0</Text>
            <IconButton icon={'add'} />
          </View>
        </View>

        <Label text={'Toilets'} wrapperStyle={{ marginBottom: 12 }} />
        <View
          style={{
            paddingLeft: 16,
            // borderColor: 'red',
            // borderWidth: 5,
            borderLeftColor: colors.GRAY_LINE_1,
            borderLeftWidth: 1,
          }}
        >
          <View style={[styles.fixture_row_wrapper, { marginBottom: 16 }]}>
            <Label text={'Standard'} wrapperStyle={styles.fixture_name_text} />
            <View style={styles.counter_wrapper}>
              <IconButton icon={'remove'} />
              <Text style={styles.count_text}>0</Text>
              <IconButton icon={'add'} />
            </View>
          </View>
          <View style={styles.fixture_row_wrapper}>
            <Label text={'Accessible'} wrapperStyle={styles.fixture_name_text} />
            <View style={styles.counter_wrapper}>
              <IconButton icon={'remove'} />
              <Text style={styles.count_text}>0</Text>
              <IconButton icon={'add'} />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.photos_section_wrapper}>
        <Label text={'Photos'} />
        <Text style={styles.photos_section_description_text}>
          Upload photos such as the restroom interior, toilets, urinals, sinks, and other notable amenities
        </Text>
        <View style={styles.photos_wrapper}>
          <View style={styles.photo_wrapper}>
            <Text>Exterior photo</Text>
          </View>
          <View style={styles.photo_wrapper}>
            <Text>Interior photo</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    borderColor: 'green',
    borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
  },
  fixtures_section_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
    // borderColor: 'blue',
    // borderWidth: 5,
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
    marginRight: 16, // ! second photo doesn't need this
    padding: 16,
    backgroundColor: colors.LIGHT_GRAY, // ! color too dark
    borderRadius: 10,
  },
});

export default PrivateRestroomInfo;
