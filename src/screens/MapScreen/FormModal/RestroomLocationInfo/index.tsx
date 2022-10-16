import React, { memo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Heading, TextField } from '@components';
import FacilityItems from './FacilityItems';
import { DEVICE_WIDTH } from '@constants';

interface RestroomLocationInfoProps {
  restroomLocations: any;
  setRestroomLocations: any;
  placeHasMultipleFloorsRef: any;
  restroomLocationFloorRef: any;
  restroomLocationDescriptionRef: any;
}

const RestroomLocationInfo = ({
  restroomLocations,
  setRestroomLocations,
  placeHasMultipleFloorsRef,
  restroomLocationFloorRef,
  restroomLocationDescriptionRef,
}: RestroomLocationInfoProps) => {
  console.log('🔥🔥🔥 RestroomLocationInfo:', placeHasMultipleFloorsRef.current?.value);

  return (
    <ScrollView style={styles.vertical_scroll_view_wrapper}>
      <Heading title={'Restroom location info'} />
      {placeHasMultipleFloorsRef.current?.value && (
        <TextField
          ref={restroomLocationFloorRef}
          label={'Which floor is it on?'}
          placeholder={'e.g. 2F'}
          isRequiredField
          errorMessage={'Please enter which floor the restroom is on'}
        />
      )}
      <TextField
        ref={restroomLocationDescriptionRef}
        label={'Where is it located?'}
        placeholder={'e.g. near the booths, in the back, etc.'}
      />
      <FacilityItems restroomLocations={restroomLocations} setRestroomLocations={setRestroomLocations} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scroll_view_wrapper: {
    width: DEVICE_WIDTH,
    borderColor: 'green',
    borderWidth: 5,
  },
});

// export default memo(RestroomLocationInfo);
export default RestroomLocationInfo;
