import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Divider, Text } from '@atoms';
import { ListCard } from '@molecules';
import { Coordinates } from '@types';

// todo: create ListEmptyComponent prop (different for SearchScreen and SubmissionsScreen) - 3/26/2023
// todo: fix problem where you can't press on ListCard while ScrollView containing images is scrolling

interface ListContentProps {
  places: any[];
  userCoordinates: Coordinates | null;
  cardType: 'search_list' | 'submissions_list';
  isVisible: boolean;
  refreshing?: boolean;
  loading: boolean;
  ListHeaderComponent?:
    | React.ComponentType<any>
    | React.ReactElement<any, string | React.JSXElementConstructor<any>>
    | null
    | undefined;
  onPressPlaceCard: any;
  onRefresh?: () => void;
  // onEndReached?: () => void;
}

const ListContent = ({
  places,
  userCoordinates,
  cardType,
  isVisible,
  refreshing = false,
  loading,
  ListHeaderComponent,
  onPressPlaceCard,
  onRefresh,
}: // onEndReached,
ListContentProps) => {
  // console.log('ListContent places.length:', places.length);
  return (
    <FlatList
      // keyExtractor={(item) => item.id.toString()}
      data={places}
      renderItem={({ item }) => {
        // const { _id, name, areaName, coordinates } = item;
        return (
          <ListCard
            place={item}
            userCoordinates={userCoordinates}
            cardType={cardType}
            onPress={() => onPressPlaceCard(item)}
          />
        );
      }}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={() => (
        <View style={styles.no_results_wrapper}>
          {loading ? <Text>loading</Text> : <Text>No places around here :(</Text>}
        </View>
      )}
      ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
      // refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />} // ! delete
      refreshing={refreshing}
      onRefresh={onRefresh}
      // onEndReached={onEndReached}
      // scrollEnabled={!loading}
      contentContainerStyle={styles.vertical_scrollable_list_content_wrapper}
      style={[styles.vertical_scrollable_list_wrapper, { display: isVisible ? 'flex' : 'none' }]}
    />
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_list_wrapper: {
    // borderColor: 'dodgerblue',
    // borderWidth: 5,
  },
  vertical_scrollable_list_content_wrapper: {
    paddingTop: 24,
    paddingBottom: 80, // * height of 'add place button' (48) + marginTop (8) + marginBottom (8) + 16
    // backgroundColor: 'pink',
  },

  no_results_wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 500,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
});

export default ListContent;
