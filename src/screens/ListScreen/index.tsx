import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet } from 'react-native';
import { Button, Divider, ListCard, Screen } from '@components';
import { colors, STATUS_BAR_HEIGHT } from '@constants';
import routes from '@routes';
import PLACE_DATA from './TEMP_PLACE_LIST.json';

const TEMP_FILTER_LIST = [
  { id: 1, name: 'Open', onPress: () => console.log('Open pressed') },
  { id: 2, name: 'Opens soon', onPress: () => console.log('Opens soon pressed') },
  { id: 3, name: 'Under $5', onPress: () => console.log('Under $5') },
  { id: 4, name: 'Men', onPress: () => console.log('Text 1') },
  { id: 5, name: 'Women', onPress: () => console.log('Text 2') },
  { id: 6, name: 'Unisex', onPress: () => console.log('Text 3') },
  { id: 7, name: 'Text 4', onPress: () => console.log('Text 3') },
];

const ListScreen = ({ navigation }) => {
  const [filterList, setFilterList] = useState([]);
  const [placeList, setPlaceList] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setFilterList(TEMP_FILTER_LIST);
      setPlaceList(PLACE_DATA.data);
    }, 1000);
  }, []);

  const onCardPress = (basicPlaceInfo) => {
    navigation.navigate(routes.PLACE_DETAILS, { basicPlaceInfo });
  };

  return (
    <Screen style={styles.screen_wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.top_buttons_scroll_view}
        contentContainerStyle={styles.top_buttons_scroll_view_content_wrapper}
      >
        {filterList.map((filter) => {
          return <Button key={filter.id} buttonType={'floating'} title={filter.name} onPress={filter.onPress} />;
        })}
      </ScrollView>

      <FlatList
        data={placeList}
        renderItem={({ item }) => <ListCard placeInfo={item} onPress={() => onCardPress(item)} />}
        ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
        style={styles.flat_list_wrapper}
        contentContainerStyle={styles.flat_list_content_wrapper}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    paddingTop: STATUS_BAR_HEIGHT, // ! delete? not sure if needed
    backgroundColor: colors.PRIMARY,
  },
  top_buttons_scroll_view: {
    flexGrow: 0,
    // borderColor: 'purple',
    // borderWidth: 2,
  },
  top_buttons_scroll_view_content_wrapper: {
    paddingLeft: 20,
    paddingRight: 15,
    paddingTop: 20,
    paddingBottom: 20,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  flat_list_wrapper: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  flat_list_content_wrapper: {
    paddingVertical: 20,
    // borderColor: 'orange',
    // borderWidth: 5,
  },
});

export default ListScreen;
