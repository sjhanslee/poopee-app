import { colors } from '@constants';
import React from 'react';
import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native';

interface LoadingModalProps {
  isVisible: boolean;
  backgroundColor?: string;
  opacity?: number;
}

const LoadingModal = ({ isVisible, backgroundColor = colors.PRIMARY, opacity = 1 }: LoadingModalProps) => {
  return (
    <Modal animationType={'fade'} visible={isVisible} transparent>
      <View style={[styles.loading_modal_content, { backgroundColor, opacity }]}>
        <ActivityIndicator />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  loading_modal_content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LoadingModal;
