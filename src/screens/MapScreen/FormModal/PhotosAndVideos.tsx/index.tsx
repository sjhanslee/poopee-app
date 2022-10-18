import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { DEVICE_WIDTH } from '@constants';
import { Label } from '@components';

interface PhotosAndVideosProps {}

const PhotosAndVideos = () => {
  return (
    <ScrollView style={styles.vertical_scroll_view_wrapper}>
      <Label title={'Photos & Videos'} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scroll_view_wrapper: {
    // width: DEVICE_WIDTH,
    borderColor: 'red',
    borderWidth: 5,
  },
});

export default PhotosAndVideos;
