import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from '@components';

const TEMP_RESTROOMS = [
  { gender: 'male', type: 'shared' },
  { gender: 'male', type: 'private' },
  { gender: 'female', type: 'shared' },
  { gender: 'female', type: 'private' },
  { gender: 'unisex', type: 'shared' },
  { gender: 'unisex', type: 'private' },
];

type NewLocationInfoProps = {
  setRestroomToAdd: any;
  onPressRestroom: () => void;
};

const NewLocationInfo = ({ setRestroomToAdd, onPressRestroom }: NewLocationInfoProps) => {
  console.log('NewLocationInfo:');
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
      <Text>NewLocationInfo</Text>
      {TEMP_RESTROOMS.map((restroom) => {
        const { gender, type } = restroom;
        return (
          <Button
            key={`${gender}${type}`}
            text={`${gender === 'male' ? "Men's" : gender === 'female' ? "Women's" : 'Unisex'} ${type} restroom`}
            // text={"Men's shared restroom"}
            iconLeft={`gender_${gender}`}
            iconRight={'chevron_right'}
            buttonType={'outlined'}
            buttonShapeType={'rectangle'}
            onPress={() => onPress(`${gender}_${type}`)}
          />
        );
      })}
      {/* <Button
        text={"Men's shared restroom"}
        iconLeft={'gender_male'}
        iconRight={'chevron_right'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('male_shared')}
      />
      <Button
        text={"Men's private restroom"}
        iconLeft={'gender_male'}
        iconRight={'chevron_right'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('male_private')}
      />
      <Button
        text={"Women's shared restroom"}
        iconLeft={'gender_female'}
        iconRight={'chevron_right'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('female_shared')}
      />
      <Button
        text={"Women's private restroom"}
        iconLeft={'gender_female'}
        iconRight={'chevron_right'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('female_private')}
      />
      <Button
        text={'Unisex shared restroom'}
        iconLeft={'gender_unisex'}
        iconRight={'chevron_right'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('unisex_shared')}
      />
      <Button
        text={'Unisex private restroom'}
        iconLeft={'gender_unisex'}
        iconRight={'chevron_right'}
        buttonType={'outlined'}
        buttonShapeType={'rectangle'}
        onPress={() => onPress('unisex_private')}
      /> */}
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

export default NewLocationInfo;
