import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Divider, Text } from '@atoms';
import { ListCard, ListCardSkeleton } from '@molecules';
import { Coordinates, CurrentTime } from '@types';
import { useTranslation } from '@hooks';

// todo: create ListEmptyComponent prop (different for SearchScreen and AdminScreen) - 3/26/2023
// todo: fix problem where you can't press on ListCard while ScrollView containing images is scrolling

interface ListContentProps {
  places: any[];
  userCoordinates: Coordinates | null;
  cardType: 'search_list' | 'admin_list';
  isVisible: boolean;
  refreshing?: boolean;
  loading: boolean;
  hasError: boolean;
  currentTime: CurrentTime;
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
  hasError,
  currentTime,
  ListHeaderComponent,
  onPressPlaceCard,
  onRefresh,
}: // onEndReached,
ListContentProps) => {
  const { t } = useTranslation();

  // console.log('loading has to be FALSE:', loading);
  // console.log('hasError has to be FALSE:', hasError);
  // console.log('places.length has to be GREATER THAN 0:', places.length);
  // console.log('!hasError && !loading && places.length > 0:', !hasError && !loading && places.length > 0);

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
            time={currentTime}
            onPress={() => onPressPlaceCard(item)}
          />
        );
      }}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={() => (
        <>
          {loading ? (
            <>
              <View // * top header with 'N places'
                style={{ height: 46 }}
              />
              <ListCardSkeleton />
              <Divider thicknessLevel={'thick'} isTransparent />
              <ListCardSkeleton />
            </>
          ) : places.length === 0 && !hasError ? (
            <View style={styles.no_results_wrapper}>
              <Text>{t('list_content.no_result')} :(</Text>
            </View>
          ) : null}
        </>
      )}
      ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
      // refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />} // ! delete
      refreshing={refreshing}
      onRefresh={onRefresh}
      // onEndReached={onEndReached}
      // scrollEnabled={!loading}
      scrollEnabled={!hasError && !loading && places.length > 0}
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
  },
});

export default ListContent;
