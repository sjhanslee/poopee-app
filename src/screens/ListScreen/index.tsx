import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Divider, IconButton, ListCard, Screen } from '@components';
import NewListCard from './NewListCard';
import { colors, fontColors, STATUS_BAR_HEIGHT } from '@constants';
import routes from '@routes';
// import PLACE_DATA from './TEMP_PLACE_LIST.json'; // ! delete file
import PLACE_DATA from './TEMP_PLACE_LIST_2.json';

const TEMP_FILTER_LIST = [
  { id: 1, name: 'open', onPress: () => console.log('Open pressed') },
  // { id: 2, name: 'opens_soon', onPress: () => console.log('Opens soon pressed') },
  { id: 3, name: 'free', onPress: () => console.log('Under $5') },
  { id: 4, name: 'accessible', onPress: () => console.log('Text 1') },
  { id: 5, name: 'men', onPress: () => console.log('Text 2') },
  { id: 6, name: 'women', onPress: () => console.log('Text 3') },
  { id: 7, name: 'unisex', onPress: () => console.log('Text 3') },
];

const ListScreen = ({ navigation }) => {
  const [filters, setFilters] = useState([]);
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      // setFilters(TEMP_FILTER_LIST);
      setPlaces(PLACE_DATA.data);
    }, 1000);
  }, []);

  const onPressCard = (basicPlaceInfo) => {
    navigation.navigate(routes.PLACE_DETAILS, { basicPlaceInfo });
  };

  return (
    <Screen style={styles.screen_wrapper}>
      {/* <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.top_buttons_scroll_view_content_wrapper}
        style={styles.top_buttons_scroll_view}
      >
        {filters.map((filter) => {
          return (
            <Button
              key={filter.id}
              buttonType={'outlined'}
              // buttonType={'floating'}
              title={filter.name}
              onPress={filter.onPress}
              buttonStyle={styles.top_button}
              textStyle={styles.top_button_text}
            />
          );
        })}
      </ScrollView>
      <FlatList
        data={places}
        renderItem={({ item }) => <ListCard placeInfo={item} onPress={() => onPressCard(item)} />}
        ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
        contentContainerStyle={styles.flat_list_content_wrapper}
        style={styles.flat_list_wrapper}
      /> */}

      <View style={styles.top_header_wrapper}>
        <IconButton icon={'add'} buttonType={'text'} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.top_buttons_scroll_view_content_wrapper}
          style={styles.top_buttons_scroll_view}
        >
          {TEMP_FILTER_LIST.map((filter) => {
            return (
              <Button
                key={filter.id}
                buttonType={'outlined'}
                // buttonType={'floating'}
                title={filter.name}
                onPress={filter.onPress}
                buttonStyle={styles.top_button}
                textStyle={styles.top_button_text}
              />
            );
          })}
        </ScrollView>
        <IconButton icon={'add'} buttonType={'text'} />
      </View>

      <FlatList
        data={places}
        renderItem={({ item }) => <NewListCard placeInfo={item} onPress={() => onPressCard(item)} />}
        ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
        contentContainerStyle={styles.flat_list_content_wrapper}
        style={styles.flat_list_wrapper}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    paddingTop: STATUS_BAR_HEIGHT, // ! delete? not sure if needed -> ios: don't need, android: need to check
    backgroundColor: colors.PRIMARY,
  },
  top_header_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderBottomColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  top_buttons_scroll_view_content_wrapper: {
    // borderColor: 'green',
    // borderWidth: 1,
  },
  top_buttons_scroll_view: {
    // flexGrow: 0, // ! don't need this anymore
    paddingVertical: 12,
    marginHorizontal: 4,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  top_button: {
    marginRight: 8, // ! the last button is also applied, need to fix this
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: colors.BACKGROUND,
  },
  top_button_text: {
    color: fontColors.SECONDARY,
  },
  flat_list_content_wrapper: {
    paddingVertical: 24,
    // backgroundColor: 'pink',
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  flat_list_wrapper: {
    // flex: 1,
    backgroundColor: colors.BACKGROUND,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  // flat_list_content_wrapper: {
  //   paddingVertical: 20,
  //   borderColor: 'orange',
  //   borderWidth: 5,
  // },
  // flat_list_wrapper: {
  //   flex: 1,
  //   backgroundColor: colors.BACKGROUND,
  //   borderColor: 'blue',
  //   borderWidth: 5,
  // },
});

export default ListScreen;
