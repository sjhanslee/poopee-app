import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, ImageBackground, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { PinchGestureHandler, PanGestureHandler } from 'react-native-gesture-handler';
import { Button, IconButton, Screen, Text } from '@components';

type FloorMapsScreenProps = {
  navigation: any;
  route: any;
};

const FloorMapsScreen = ({ navigation, route }: FloorMapsScreenProps) => {
  const { floors } = route.params;
  // console.log('FloorMapsScreen floors:', floors);

  const [currentFloorIndex, setCurrentFloorIndex] = useState(0);
  const [floorMapImageDimensionInfo, setFloorMapImageDimensionInfo] = useState({ width: 0, height: 0 });

  const imageScaleRef = useRef(new Animated.Value(1)).current;
  const imageTranslateXRef = useRef(new Animated.Value(0)).current;
  // console.log('imageScaleRef:', imageScaleRef);

  useEffect(() => {
    const firstFloorIndex = floors.findIndex((floor) => floor.name === '1F');
    if (firstFloorIndex !== -1) {
      setCurrentFloorIndex(firstFloorIndex);
    } else {
      // const lowestFloor = floors[0].name;
      // setCurrentFloorIndex(lowestFloor);
    }
  }, []);

  useEffect(() => {
    Image.getSize(floors[currentFloorIndex].imageUrl, (width, height) => {
      // console.log('width:', width, 'height', height);
      setFloorMapImageDimensionInfo({ width, height });
    });

    // if (imageScaleRef != 1) {
    imageScaleRef.setValue(1);
    // }
  }, [currentFloorIndex]);

  const onPinchImage = Animated.event([{ nativeEvent: { scale: imageScaleRef } }], { useNativeDriver: true });

  const onPanImage = Animated.event([{ nativeEvent: { translationX: imageTranslateXRef } }], {
    // listener: (event) => console.log('Hello', event.nativeEvent),
    useNativeDriver: true,
  });

  return (
    <Screen style={styles.wrapper}>
      <ScrollView horizontal style={{ flexGrow: 0, borderColor: 'red', borderWidth: 5 }}>
        {floors?.map((floor, index) => {
          const { name } = floor;
          return (
            <Button
              key={name}
              text={name}
              buttonType={currentFloorIndex === index ? 'contained' : 'outlined'}
              onPress={() => setCurrentFloorIndex(index)}
            />
          );
        })}
      </ScrollView>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          borderColor: 'blue',
          borderWidth: 5,
        }}
      >
        <Pressable
          onPress={({ nativeEvent }) => {
            const { locationX, locationY, pageX, pageY } = nativeEvent;
            console.log('locationX', locationX, 'locationY', locationY, 'pageX', pageX, 'pageY', pageY);
          }}
          style={{ borderColor: 'green', borderWidth: 5 }}
        >
          <ImageBackground
            source={{ uri: floors[currentFloorIndex].imageUrl }}
            style={{
              height: floorMapImageDimensionInfo.height,
              width: floorMapImageDimensionInfo.width,
              // transform: [{ scale: imageScaleRef }, { translateX: imageTranslateXRef }],
            }}
          >
            {floors[currentFloorIndex].restroomLocationCoordinates?.map((coordinatesPair, index) => {
              const { x, y } = coordinatesPair;
              console.log('coordinatesPair:', coordinatesPair);
              return (
                <View
                  key={index}
                  style={{
                    width: 10,
                    height: 10,
                    backgroundColor: 'red',
                    transform: [{ translateX: x }, { translateY: y }],
                  }}
                />
                // <IconButton
                //   key={index}
                //   icon={'add'}
                //   buttonStyle={{
                //     alignSelf: 'flex-start',
                //     transform: [{ translateX: x }, { translateY: y }],
                //     backgroundColor: 'red',
                //   }}
                // />
              );
            })}
          </ImageBackground>
        </Pressable>
      </View>
      <PanGestureHandler onGestureEvent={onPanImage}>
        <Animated.View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            borderColor: 'blue',
            borderWidth: 5,
          }}
        >
          <PinchGestureHandler onGestureEvent={onPinchImage}>
            <Animated.Image
              source={{ uri: floors[currentFloorIndex].imageUrl }}
              style={{
                height: floorMapImageDimensionInfo.height,
                width: floorMapImageDimensionInfo.width,
                transform: [{ scale: imageScaleRef }, { translateX: imageTranslateXRef }],
              }}
            />
          </PinchGestureHandler>
        </Animated.View>
      </PanGestureHandler>
    </Screen>
  );
};

const styles = StyleSheet.create({
  wrapper: {},
});

export default FloorMapsScreen;
