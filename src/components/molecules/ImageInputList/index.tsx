import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler'; // * needed for android
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { ImageInput } from '@atoms';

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
    // console.log('ImageInputList imageUrls:', JSON.stringify(imageUrls, null, 2));

    // const isImageUrl

    const draggableImageInputListRef = useRef(null);

    const scrollToEnd = () => {
      draggableImageInputListRef?.current?.scrollToEnd();
    };

    // const onContentSizeChange = () => {
    //   if (imageUrls)
    // }

    return (
      <DraggableFlatList
        ref={draggableImageInputListRef} // todo: change name
        keyExtractor={(item) => item}
        data={imageUrls}
        renderItem={({ item, drag, getIndex, isActive }) => {
          // const { uri, type, name } = item;
          return (
            <ScaleDecorator
            // activeScale={1.05}
            >
              <View style={styles.image_input_wrapper}>
                <ImageInput
                  imageUrl={item}
                  // onChangeImage={(action: 'delete' | 'replace') => {
                  //   if (action === 'delete') {
                  //     console.log('=== DELETE ===');
                  //     onDeleteImage(uri);
                  //   } else {
                  //     console.log('=== REPLACE ===');
                  //     onReplaceImage(uri);
                  //   }
                  // }}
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
              //  onChangeImage={onAddImages}
              onAddImages={onAddImages}
            />
          );
        }}
        //   // onDragBegin={() => console.log('onDragBegin')}
        //   // onRelease={() => console.log('onRelease')}
        onDragEnd={({ data }) => onDragEndImageInput(data)}
        onContentSizeChange={scrollToEnd} // todo: change scrolling logic (only scroll to end when size is increased)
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
    // borderColor: 'blue',
    // borderWidth: 10,
  },
  horizontal_scrollable_photos_content_wrapper: {
    paddingVertical: 12, // ! temp value
    paddingHorizontal: 16,
    // borderColor: 'blue',
    // borderWidth: 1,
  },

  image_input_wrapper: {
    marginRight: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
});

export default ImageInputList;
