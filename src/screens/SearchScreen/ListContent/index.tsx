import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Divider } from '@components';
import NewListCard from './NewListCard';
import { colors, STATUS_BAR_HEIGHT } from '@constants';
import routes from '@routes';

// todo: fix problem where you can't press on ListCard while ScrollView containing images is scrolling

interface ListContentProps {
  places: any;
  isVisible: boolean;
}

const ListContent = ({ places, isVisible }: ListContentProps) => {
  const navigation = useNavigation();

  const onPressCard = (basicPlaceInfo) => {
    console.log('PRESS');
    navigation.navigate(routes.PLACE_DETAILS, { basicPlaceInfo });
  };

  return (
    <View style={[styles.screen_wrapper, { display: isVisible ? 'flex' : 'none' }]}>
      <FlatList
        data={places}
        renderItem={({ item }) => <NewListCard placeInfo={item} onPress={() => onPressCard(item)} />}
        ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
        contentContainerStyle={styles.flat_list_content_wrapper}
        style={styles.flat_list_wrapper}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    paddingTop: STATUS_BAR_HEIGHT + 60, // * 60 is height of Header
    backgroundColor: colors.PRIMARY,
    // backgroundColor: 'green',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  flat_list_content_wrapper: {
    // paddingVertical: 24,
    paddingTop: 24,
    paddingBottom: 80, // * height of 'add place button' (48) + marginTop (8) + marginBottom (8) + 16
    // backgroundColor: 'pink',
  },
  flat_list_wrapper: {
    backgroundColor: colors.BACKGROUND,
    // borderColor: 'dodgerblue',
    // borderWidth: 10,
  },
});

export default ListContent;
