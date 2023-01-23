import React, { useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import ImageInput from '../ImageInput';

// todo: add option to add tags to images
// todo: prevent scrollToEnd on DELETE or REPLACE (should only scroll to end on ADD)

type ImageInputListProps = {
  imageFiles: any[];
  maxNumberOfSelectableImages?: number;
  onAddImages: any;
  onDeleteImage: any;
  onReplaceImage: any;
};

const ImageInputList = ({
  imageFiles = [],
  maxNumberOfSelectableImages = 15,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
}: ImageInputListProps) => {
  const imagesScrollViewRef = useRef(null);

  const scrollToEnd = () => {
    imagesScrollViewRef?.current?.scrollToEnd();
  };

  // const onContentSizeChange = () => {
  //   if (imageFiles)
  // }

  return (
    <ScrollView
      ref={imagesScrollViewRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      onContentSizeChange={scrollToEnd}
      contentContainerStyle={styles.horizontal_scrollable_photos_content_wrapper}
      style={styles.horizontal_scrollable_photos_wrapper}
    >
      {imageFiles.map((imageFile) => {
        const { uri, type, name } = imageFile;
        return (
          <View key={uri} style={styles.image_input_wrapper}>
            <ImageInput
              imageUri={uri}
              // onChangeImage={(action: 'delete' | 'replace') => {
              //   if (action === 'delete') {
              //     console.log('=== DELETE ===');
              //     onDeleteImage(uri);
              //   } else {
              //     console.log('=== REPLACE ===');
              //     onReplaceImage(uri);
              //   }
              // }}
              onDeleteImage={() => onDeleteImage(uri)}
              onReplaceImage={onReplaceImage}
            />
          </View>
        );
      })}
      <ImageInput
        maxNumberOfSelectableImages={maxNumberOfSelectableImages}
        //  onChangeImage={onAddImages}
        onAddImages={onAddImages}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  horizontal_scrollable_photos_wrapper: {
    // flexDirection: 'row',
  },
  horizontal_scrollable_photos_content_wrapper: {
    paddingHorizontal: 16,
  },

  image_input_wrapper: {
    marginRight: 8,
  },
});

export default ImageInputList;
