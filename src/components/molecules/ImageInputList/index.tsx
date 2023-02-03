import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { ImageInput } from '@atoms';

// todo: change onContentSizeChange logic (prevent scrollToEnd on DELETE, REPLACE, or DRAG (should only scroll to end on ADD)
// todo: add option to add tags to images
// todo: add isEditable or isViewOnly prop to differentiate between view only and edit mode

type ImageInputListProps = {
  imageFiles: any[];
  maxNumberOfSelectableImages?: number;
  onAddImages: any;
  onDeleteImage: any;
  onReplaceImage: any;
  onDragEndImageInput: any;
};

const ImageInputList = ({
  imageFiles = [],
  maxNumberOfSelectableImages = 15,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
  onDragEndImageInput,
}: ImageInputListProps) => {
  console.log('imageFiles:', JSON.stringify(imageFiles, null, 2));
  const draggableImageInputListRef = useRef(null);

  const scrollToEnd = () => {
    draggableImageInputListRef?.current?.scrollToEnd();
  };

  // const onContentSizeChange = () => {
  //   if (imageFiles)
  // }

  // const onDragEndImageInput = (updatedImageFiles) => {

  // };

  return (
    <DraggableFlatList
      //
      ListFooterComponent={() => {
        return (
          <ImageInput
            maxNumberOfSelectableImages={maxNumberOfSelectableImages}
            //  onChangeImage={onAddImages}
            onAddImages={onAddImages}
          />
        );
      }}
      ref={draggableImageInputListRef} // todo: change name
      keyExtractor={(item) => item.uri}
      data={imageFiles}
      renderItem={({ item, drag, getIndex, isActive }) => {
        const { uri, type, name } = item;
        return (
          <ScaleDecorator
          // activeScale={1.05}
          >
            <View style={styles.image_input_wrapper}>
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
                onLongPress={drag}
              />
            </View>
          </ScaleDecorator>
        );
      }}
      //   // onDragBegin={() => console.log('onDragBegin')}
      //   // onRelease={() => console.log('onRelease')}
      onDragEnd={({ data }) => onDragEndImageInput(data)}
      onContentSizeChange={scrollToEnd} // todo: change scrolling logic (only scroll to end when size is increased)
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.horizontal_scrollable_photos_content_wrapper}
      style={styles.horizontal_scrollable_photos_wrapper}
    />
  );
};

const styles = StyleSheet.create({
  horizontal_scrollable_photos_wrapper: {
    // flexDirection: 'row',
    // borderColor: 'red',
    // borderWidth: 1,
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
