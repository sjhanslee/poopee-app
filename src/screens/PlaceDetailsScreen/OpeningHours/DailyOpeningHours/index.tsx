import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@components';

type DailyOpeningHoursProps = {
  dayName: 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday';
  timeRanges: any[];
};

const DailyOpeningHours = ({ dayName, timeRanges }: DailyOpeningHoursProps) => {
  return (
    <View style={styles.daily_opening_hours_wrapper}>
      <Text style={styles.day_text}>{dayName}</Text>
      <View style={styles.daily_time_ranges_wrapper}>
        {timeRanges.map((timeRange, index) => {
          // console.log('timeRange:', timeRange);
          if (timeRange == null) return;
          return (
            <Text key={index} style={styles.time_range_text}>
              {timeRange}
            </Text>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  daily_opening_hours_wrapper: {
    flexDirection: 'row',
    marginVertical: 4,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  daily_time_ranges_wrapper: {
    flex: 1,
    // borderColor: 'dodgerblue',
    // borderWidth: 1,
  },
  day_text: {
    width: 120, // ! temp
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  time_range_text: {
    // borderColor: 'purple',
    // borderWidth: 1,
  },
});

export default DailyOpeningHours;

// const renderDayText = (dayNumber: number) => {
//   switch (dayNumber) {
//     case 0:
//       return 'Sunday';
//     // return 'Sun';
//     case 1:
//       return 'Monday';
//     // return 'Mon';
//     case 2:
//       return 'Tuesday';
//     // return 'Tue';
//     case 3:
//       return 'Wednesday';
//     // return 'Wed';
//     case 4:
//       return 'Thursday';
//     // return 'Thu';
//     case 5:
//       return 'Friday';
//     // return 'Fri';
//     case 6:
//       return 'Saturday';
//     // return 'Sat';
//     default: // do nothing
//       break;
//   }
// };

// const renderOpeningHours = (openTime: string, closeTime: string) => {
//   // const amOrPm =
//   return `${openTime} ~ ${closeTime}`;
// };
