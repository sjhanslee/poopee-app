import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutDown, Layout } from 'react-native-reanimated';
import ListCard from '../ListCard';
import { colors, defaultStyles } from '@constants';
import { Coordinates, CurrentTime } from '@types';

const DURATION = 200;
const DELAY = 200;

interface MapCardProps {
  place: any;
  userCoordinates: Coordinates | null;
  isAdmin?: boolean;
  time: CurrentTime;
  onPress: (place: any) => void;
}

const MapCard: React.FC<MapCardProps> = ({ place, userCoordinates, isAdmin = false, time, onPress }) => {
  return (
    <Animated.View
      entering={FadeInUp.duration(DURATION)
        .delay(DELAY)
        .withInitialValues({ transform: [{ translateY: 30 }], opacity: 0 })}
      exiting={FadeOutDown.duration(DURATION)
        .delay(DELAY)
        .withInitialValues({ transform: [{ translateY: 0 }], opacity: 1 })}
      layout={Layout}
      style={styles.outer_wrapper}
    >
      <View style={styles.inner_wrapper}>
        <ListCard place={place} userCoordinates={userCoordinates} isAdmin={isAdmin} time={time} onPress={onPress} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  outer_wrapper: {
    position: 'absolute',
    bottom: 4,
    left: 0,
    right: 0,
    marginHorizontal: 16,
    backgroundColor: colors.WHITE,
    borderRadius: 20,
    ...defaultStyles.shadow_dark,
    zIndex: 1,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  inner_wrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    // borderColor: 'blue',
    // borderWidth: 5,
  },
});

export default MapCard;
