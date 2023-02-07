import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Button } from '@atoms';
import { TextField } from '@molecules';
import { OverlayModal } from '@organisms';
import { defaultStyles } from '@constants';

// todo: add error message logic

type FloorCodeModalProps = {
  initialFloorCode: string;
  isVisible: boolean;
  onClose: () => void;
  onDone: (updatedFloorCode: string) => void;
};

const FloorCodeModal = ({ initialFloorCode = '', isVisible, onClose, onDone }: FloorCodeModalProps) => {
  const [floorCode, setFloorCode] = useState(initialFloorCode);

  return (
    <OverlayModal title={'Floor code/name'} isVisible={isVisible} onClose={onClose}>
      <TextField
        labelText={'Floor code'}
        placeholder={'floor_1, lower_level, etc.'}
        value={floorCode}
        // isRequiredField
        // showErrorMessage={showErrorMessage}
        // errorMessage={'required'}
        onChangeText={setFloorCode}
        // onBlur={}
        autoCapitalize={'none'}
      />
      <Button
        text={'Done'}
        buttonShapeType={'rounded_corners'}
        isDisabled={!floorCode}
        onPress={() => onDone(floorCode)}
        buttonStyle={styles.done_button}
      />
    </OverlayModal>
  );
};

const styles = StyleSheet.create({
  done_button: {
    marginHorizontal: 16,
    marginBottom: 24,
    ...defaultStyles.shadow_dark,
  },
});

export default FloorCodeModal;
