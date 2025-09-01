import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Divider, IconButton, Text } from '@atoms';
import { ListCard, ListCardSkeleton } from '@molecules';
import { Coordinates, CurrentTime } from '@types';
import { useTranslation } from '@hooks';

// todo: create ListEmptyComponent prop (different for SearchScreen and AdminScreen) - 3/26/2023
// todo: fix problem where you can't press on ListCard while ScrollView containing images is scrolling

interface ListContentProps {
  places: any[];
  userCoordinates: Coordinates | null;
  isVisible: boolean;
  isAdmin?: boolean;
  refreshing?: boolean;
  loading: boolean;
  hasError: boolean;
  currentTime: CurrentTime;
  onPressPlaceCard: (place: any) => void;
  onRefresh?: () => void;
  // onEndReached?: () => void;
}

const ListContent = ({
  places,
  userCoordinates,
  isVisible,
  isAdmin = false,
  refreshing = false,
  loading,
  hasError,
  currentTime,
  onPressPlaceCard,
  onRefresh,
}: // onEndReached,
ListContentProps) => {
  const { t } = useTranslation();

  const [showBackToTopButton, setShowBackToTopButton] = useState<boolean>(false);

  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (places.length === 0) {
      return;
    }
    flatListRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [places]);

  const keyExtractor = useCallback((item: any, index: number) => {
    return item._id;
  }, []);

  const renderItem = useCallback(
    (prop) => {
      const { item } = prop;
      return (
        <ListCard
          place={item}
          userCoordinates={userCoordinates}
          isAdmin={isAdmin}
          currentTime={currentTime.time}
          onPress={onPressPlaceCard}
        />
      );
    },
    [userCoordinates],
  );

  const ListHeaderComponent = useCallback(() => {
    return (
      <View style={styles.list_header_wrapper}>
        <Text type={'label'}>{places.length} places</Text>
      </View>
    );
  }, [places.length]);

  const ListEmptyComponent = useCallback(() => {
    return (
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
    );
  }, [loading, places.length, hasError]);

  const ItemSeparatorComponent = useCallback(() => {
    return <Divider isTransparent thicknessLevel={'thick'} />;
  }, []);

  const scrollToTop = () => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  return (
    <>
      <FlatList
        ref={flatListRef}
        keyExtractor={keyExtractor}
        data={places}
        renderItem={renderItem}
        initialNumToRender={5}
        ListHeaderComponent={places.length ? ListHeaderComponent : null}
        ListEmptyComponent={ListEmptyComponent}
        ItemSeparatorComponent={ItemSeparatorComponent}
        refreshing={refreshing}
        onRefresh={onRefresh}
        onScroll={({ nativeEvent }) => {
          if (nativeEvent.contentOffset.y > 400) {
            setShowBackToTopButton(true);
          } else {
            setShowBackToTopButton(false);
          }
        }}
        scrollEnabled={!hasError && !loading && places.length > 0}
        contentContainerStyle={styles.vertical_scrollable_list_content_wrapper}
        style={[styles.vertical_scrollable_list_wrapper, { display: isVisible ? 'flex' : 'none' }]}
      />
      {showBackToTopButton && (
        <IconButton
          icon="chevron_up"
          isFloating
          hitSlop={{ top: 12, right: 8, bottom: 12, left: 12 }}
          onPress={scrollToTop}
          pressableStyle={styles.back_to_top_button_pressable}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_list_wrapper: {
  },
  vertical_scrollable_list_content_wrapper: {
    paddingTop: 24,
    paddingBottom: 160, // * height of 'add place button' (48) + marginTop (8) + marginBottom (8) + 16
  },

  list_header_wrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },

  no_results_wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 500,
  },

  back_to_top_button_pressable: {
    position: 'absolute',
    bottom: 96,
    right: 8,
  },
});

export default ListContent;
