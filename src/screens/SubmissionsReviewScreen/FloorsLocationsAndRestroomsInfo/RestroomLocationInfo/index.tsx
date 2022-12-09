import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from '@components';
// import PublicRestroomPlaceModal from '../../PublicRestroomPlaceModal';

type RestroomLocationInfoProps = {
  setRestroomToAdd: any;
  onPressRestroom: () => void;
};

const RestroomLocationInfo = ({ setRestroomToAdd, onPressRestroom }: RestroomLocationInfoProps) => {
  console.log('RestroomLocationInfo:');
  // const [showPublicRestroomPlaceModal, setShowPublicRestroomPlaceModal] = useState(false);
  // const [selectedRestroom, setSelectedRestroom] = useState(''); // only used for PublicRestroomPlaceModal

  // * only used for SingleFloorPlaceModal
  // const togglePublicRestroomPlaceModalVisibility = () => {
  //   setShowPublicRestroomPlaceModal((prevState) => !prevState);
  // };

  // * MultiFloorPlace & SingleFloorPlace vs PublicRestroomPlace
  const onPress = (restroomGenderAndType: string) => {
    setRestroomToAdd(restroomGenderAndType);
    onPressRestroom();
    // setRestroomToAdd ? setRestroomToAdd(restroomGenderAndType) : setSelectedRestroom(restroomGenderAndType);
    // onPressRestroom ? onPressRestroom() : togglePublicRestroomPlaceModalVisibility();
  };

  return (
    <View style={styles.wrapper}>
      <Text>RestroomLocationInfo</Text>
      <Button
        text={"Men's shared restroom"}
        iconLeft={'gender_male'}
        iconRight={'add'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('male_shared')}
      />
      <Button
        text={"Men's private restroom"}
        iconLeft={'gender_male'}
        iconRight={'add'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('male_private')}
      />
      <Button
        text={"Women's shared restroom"}
        iconLeft={'gender_female'}
        iconRight={'add'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('female_shared')}
      />
      <Button
        text={"Women's private restroom"}
        iconLeft={'gender_female'}
        iconRight={'add'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('female_private')}
      />
      <Button
        text={'Unisex shared restroom'}
        iconLeft={'gender_unisex'}
        iconRight={'add'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('unisex_shared')}
      />
      <Button
        text={'Unisex private restroom'}
        iconLeft={'gender_unisex'}
        iconRight={'add'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('unisex_private')}
      />

      {/* {showPublicRestroomPlaceModal && (
        <PublicRestroomPlaceModal
          selectedRestroom={selectedRestroom}
          isVisible={showPublicRestroomPlaceModal}
          onClose={togglePublicRestroomPlaceModalVisibility}
        />
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
});

export default RestroomLocationInfo;
