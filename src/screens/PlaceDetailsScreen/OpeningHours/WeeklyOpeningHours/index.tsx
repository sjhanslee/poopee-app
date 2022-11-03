import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@components';
import DailyOpeningHours from './DailyOpeningHours';

type WeeklyOpeningHoursProps = {
  openingHours: any[];
};

const WeeklyOpeningHours = ({ openingHours }: WeeklyOpeningHoursProps) => {
  return (
    <View style={styles.weekly_opening_hours_wrapper}>
      {openingHours?.map((day, dayIndex, daysArray) => {
        const { dayNumber, timeRanges } = day;
        // console.log('❌ dayNum:', dayNumber, 'timeRanges', timeRanges);
        return (
          <DailyOpeningHours
            key={dayNumber}
            dayNumber={dayNumber}
            timeRanges={timeRanges}
            dayIndex={dayIndex}
            daysArray={daysArray}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  weekly_opening_hours_wrapper: {
    borderColor: 'yellow',
    borderWidth: 5,
  },
});

export default WeeklyOpeningHours;
