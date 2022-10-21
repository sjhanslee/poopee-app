import React, { forwardRef, memo, useEffect, useImperativeHandle, useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { Label, OptionalTextField } from '@components';

// todo: find out why memo doesn't work here (scenario: after pressing 'done' for additional checklist)
// todo (stretch): customize Switch component

export type MultipleFloorsQuestionHandle = {
  value: boolean;
  getValue: () => boolean;
};

type MultipleFloorsQuestionProps = {
  placeFloorsDescriptionRef: any;
  currentMultipleFloorsState: boolean;
  currentFloorsDescription: string;
};

const MultipleFloorsQuestion = forwardRef(
  (
    { placeFloorsDescriptionRef, currentMultipleFloorsState, currentFloorsDescription }: MultipleFloorsQuestionProps,
    ref,
  ) => {
    // console.log('⭐️ MultipleFloorsQuestion:');
    const [hasMultipleFloors, setHasMultipleFloors] = useState(currentMultipleFloorsState); // ! not sure if good practice to assign value here

    // useEffect(() => {
    //   setHasMultipleFloors(currentMultipleFloorsState);
    // }, []);

    // todo: look more into this
    useImperativeHandle(ref, () => {
      return {
        value: hasMultipleFloors,
        getValue: () => hasMultipleFloors,
      };
    });

    const toggleMultipleFloorsStatus = () => {
      setHasMultipleFloors((prevState) => !prevState);
    };

    return (
      <>
        <View style={styles.multiple_floors_line_wrapper}>
          <Label title={'Are there multiple floors?'} />
          <Switch
            value={hasMultipleFloors}
            onValueChange={toggleMultipleFloorsStatus}
            style={styles.multiple_floors_switch}
          />
        </View>
        {hasMultipleFloors && (
          <OptionalTextField
            ref={placeFloorsDescriptionRef}
            label={'Floors'}
            placeholder={'B3~1F, 1MF, 2~11F'}
            initialValue={currentFloorsDescription}
          />
        )}
      </>
    );
  },
);

const styles = StyleSheet.create({
  multiple_floors_line_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 24,
  },
  multiple_floors_switch: {
    marginLeft: 16,
  },
});

// export default memo(MultipleFloorsQuestion); // works but commenting out
export default MultipleFloorsQuestion;
