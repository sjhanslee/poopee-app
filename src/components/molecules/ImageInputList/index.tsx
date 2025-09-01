import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler'; // * needed for android
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { ImageInput } from '@atoms';

// todo: fix scrollToEnd, after updating react-native from 0.68.1 to 0.71.4 it started to not scroll all the way to the end most of the time
// todo: change onContentSizeChange logic (prevent scrollToEnd on DELETE, REPLACE, or DRAG (should only scroll to end on ADD)
// todo: add option to add tags to images
// todo: add isEditable or isViewOnly prop to differentiate between view only and edit mode

interface ImageInputListProps {
  imageUrls: string[];
  maxNumberOfSelectableImages?: number;
  onAddImages: (imageUrls: string[]) => void;
  onDeleteImage: (imageUrl: string) => void;
  onReplaceImage: (prevImageUrl: string, newImageUrl: string) => void;
  onDragEndImageInput: (updatedImageData: string[]) => void;
}

const ImageInputList = gestureHandlerRootHOC(
  ({
    imageUrls = [],
    maxNumberOfSelectableImages = 15,
    onAddImages,
    onDeleteImage,
    onReplaceImage,
    onDragEndImageInput,
  }: ImageInputListProps) => {
    const draggableImageInputListRef = useRef(null);

    // * if there are 3 or more images, scroll to end
    const onContentSizeChange = () => {
      if (imageUrls.length >= 3) {
        draggableImageInputListRef?.current?.scrollToEnd();
      }
    };

    return (
      <DraggableFlatList
        ref={draggableImageInputListRef} // todo: change name
        keyExtractor={(item) => item}
        data={imageUrls}
        renderItem={({ item, drag, getIndex, isActive }) => {
          return (
            <ScaleDecorator>
              <View style={styles.image_input_wrapper}>
                <ImageInput
                  imageUrl={item}
                  isDisabled={isActive}
                  onDeleteImage={() => onDeleteImage(item)}
                  onReplaceImage={onReplaceImage}
                  onLongPress={drag}
                />
              </View>
            </ScaleDecorator>
          );
        }}
        ListFooterComponent={() => {
          return (
            <ImageInput
              maxNumberOfSelectableImages={maxNumberOfSelectableImages}
              onAddImages={onAddImages}
            />
          );
        }}
        onDragEnd={({ data }) => onDragEndImageInput(data)}
        onContentSizeChange={onContentSizeChange} // todo: change scrolling logic (only scroll to end when size is increased)
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scrollable_photos_content_wrapper}
        containerStyle={styles.horizontal_scrollable_photos_wrapper}
      />
    );
  },
);

const styles = StyleSheet.create({
  horizontal_scrollable_photos_wrapper: {
  },
  horizontal_scrollable_photos_content_wrapper: {
    paddingVertical: 12, // ! temp value
    paddingHorizontal: 16,
  },

  image_input_wrapper: {
    marginRight: 8,
  },
});

export default ImageInputList;
