import { Text } from '@components';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MIDNIGHT, ONE_MINUTE_BEFORE_MIDNIGHT } from '@constants';

type DailyOpeningHoursProps = {
  dayNumber: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  timeRanges: any[];
  dayIndex: number;
  daysArray: any[];
};

const DailyOpeningHours = ({ dayNumber, timeRanges, dayIndex, daysArray }: DailyOpeningHoursProps) => {
  const getDailyTimeRanges = (dayNumber: number, timeRanges: any[]) => {
    if (timeRanges.length === 0) {
      console.log('👍👍👍👍👍👍👍👍👍👍👍');
      return ['closed'];
      // return ['👍 CLOSED 2'];
    }
    const RESULT = timeRanges?.map((timeRange, timeRangeIndex, timeRangesArray) => {
      const { openTime, closeTime } = timeRange;
      // console.log('day', renderDayText(dayNumber), 'timeRangeIndex', timeRangeIndex, openTime, closeTime);

      const isFirstTimeRangeOfDay = timeRangeIndex === 0; // ! don't need this technically since first openTime would be 00:00 aka 'isOpeningAtMidnight'
      if (isFirstTimeRangeOfDay) {
        const isOpeningAtMidnight = openTime === MIDNIGHT;
        if (isOpeningAtMidnight) {
          const previousDayIndex = dayIndex === 0 ? 6 : dayIndex - 1;
          const timeRangesForPreviousDay = daysArray[previousDayIndex]?.timeRanges;
          const lastCloseTimeForPreviousDay = timeRangesForPreviousDay[timeRangesForPreviousDay?.length - 1]?.closeTime;
          const wasOpenPreviousDayUntilMidnight = lastCloseTimeForPreviousDay === ONE_MINUTE_BEFORE_MIDNIGHT;
          if (wasOpenPreviousDayUntilMidnight) {
            // console.log('🔥🔥🔥 SKIP 🔥🔥🔥', renderDayText(dayNumber));
            const isOnlyTimeRangeOfDay = timeRangesArray.length === 1;
            if (isOnlyTimeRangeOfDay) {
              return 'closed';
              // return '👍 CLOSED 1';
              // return <Text key={timeRangeIndex}>CLOSED 1</Text>;
            }
            return;
            // return '👍 NULL';
          }
        }
      }

      const isLastTimeRangeOfDay = timeRangeIndex === timeRangesArray.length - 1;
      // console.log('isLastTimeRangeOfDay:', isLastTimeRangeOfDay);
      if (isLastTimeRangeOfDay) {
        const isOpenUntilMidnight = closeTime === ONE_MINUTE_BEFORE_MIDNIGHT;
        const nextDayIndex = dayIndex === 6 ? 0 : dayIndex + 1;
        // console.log('todaysIndex', dayIndex, 'nextDayIndex:', nextDayIndex);
        if (isOpenUntilMidnight) {
          const firstTimeRangeForNextDay = daysArray[nextDayIndex]?.timeRanges[0];
          const isOpenNextDayAtMidnight = firstTimeRangeForNextDay?.openTime === MIDNIGHT;
          if (isOpenNextDayAtMidnight) {
            return renderOpeningHours(openTime, firstTimeRangeForNextDay?.closeTime);
            // return (
            //   <Text key={timeRangeIndex} style={styles.time_range_text}>
            //     {renderOpeningHours(openTime, firstTimeRangeForNextDay?.closeTime)}
            //   </Text>
            // );
          }
        }
      }
      return renderOpeningHours(openTime, closeTime);
      // return (
      //   <Text key={timeRangeIndex} style={styles.time_range_text}>
      //     {renderOpeningHours(openTime, closeTime)}
      //   </Text>
      // );
    });

    console.log('RESULT:', JSON.stringify(RESULT, null, 2));
    return RESULT;
  };

  const renderDayText = (dayNumber: number) => {
    switch (dayNumber) {
      case 0:
        return 'Sunday';
      // return 'Sun';
      case 1:
        return 'Monday';
      // return 'Mon';
      case 2:
        return 'Tuesday';
      // return 'Tue';
      case 3:
        return 'Wednesday';
      // return 'Wed';
      case 4:
        return 'Thursday';
      // return 'Thu';
      case 5:
        return 'Friday';
      // return 'Fri';
      case 6:
        return 'Saturday';
      // return 'Sat';
      default: // do nothing
        break;
    }
  };

  const renderOpeningHours = (openTime: string, closeTime: string) => {
    // const amOrPm =
    return `${openTime} ~ ${closeTime}`;
  };

  // const renderOpeningHours = (dayNumber: number, timeRanges: any[]) => {
  //   //
  // };

  // const renderOpeningHours = (dayNumber: number, openTime: string, closeTime: string) => {
  //   //
  // };

  // console.log('getDailyTimeRanges', getDailyTimeRanges(dayNumber, timeRanges));
  return (
    <View key={dayNumber} style={styles.daily_opening_hours_wrapper}>
      <Text style={styles.day_text}>{renderDayText(dayNumber)}</Text>
      <View style={styles.daily_time_ranges_wrapper}>
        {getDailyTimeRanges(dayNumber, timeRanges).map((timeRange, index) => {
          console.log('timeRange:', timeRange);
          return <Text key={index}>{timeRange}</Text>;
        })}
        {/* {timeRanges.map((timeRange, timeRangeIndex, timeRangesArray) => {
          const { openTime, closeTime } = timeRange;
          console.log('day', renderDayText(dayNumber), 'timeRangeIndex', timeRangeIndex, openTime, closeTime);

          const isFirstTimeRangeOfDay = timeRangeIndex === 0; // ! don't need this technically since first openTime would be 00:00 aka 'isOpeningAtMidnight'
          if (isFirstTimeRangeOfDay) {
            const isOpeningAtMidnight = openTime === MIDNIGHT;
            if (isOpeningAtMidnight) {
              const previousDayIndex = dayIndex === 0 ? 6 : dayIndex - 1;
              const timeRangesForPreviousDay = daysArray[previousDayIndex]?.timeRanges;
              const lastCloseTimeForPreviousDay =
                timeRangesForPreviousDay[timeRangesForPreviousDay?.length - 1]?.closeTime;
              const wasOpenPreviousDayUntilMidnight = lastCloseTimeForPreviousDay === ONE_MINUTE_BEFORE_MIDNIGHT;
              if (wasOpenPreviousDayUntilMidnight) {
                console.log('🔥🔥🔥 SKIP 🔥🔥🔥', renderDayText(dayNumber));
                const isOnlyTimeRangeOfDay = timeRangesArray.length === 1;
                if (isOnlyTimeRangeOfDay) {
                  return <Text key={timeRangeIndex}>CLOSED 1</Text>;
                }
                return;
              }
            }
          }

          const isLastTimeRangeOfDay = timeRangeIndex === timeRangesArray.length - 1;
          console.log('isLastTimeRangeOfDay:', isLastTimeRangeOfDay);
          if (isLastTimeRangeOfDay) {
            const isOpenUntilMidnight = closeTime === ONE_MINUTE_BEFORE_MIDNIGHT;
            const nextDayIndex = dayIndex === 6 ? 0 : dayIndex + 1;
            console.log('todaysIndex', dayIndex, 'nextDayIndex:', nextDayIndex);
            if (isOpenUntilMidnight) {
              const firstTimeRangeForNextDay = daysArray[nextDayIndex]?.timeRanges[0];
              const isOpenNextDayAtMidnight = firstTimeRangeForNextDay?.openTime === MIDNIGHT;
              if (isOpenNextDayAtMidnight) {
                return (
                  <Text key={timeRangeIndex} style={styles.time_range_text}>
                    {renderOpeningHours(openTime, firstTimeRangeForNextDay?.closeTime)}
                  </Text>
                );
              }
            }
          }
          return (
            <Text key={timeRangeIndex} style={styles.time_range_text}>
              {renderOpeningHours(openTime, closeTime)}
            </Text>
          );
        })}
        {timeRanges.length === 0 && <Text>CLOSED 2</Text>} */}
      </View>
      {/* <Text style={styles.time_range_text}>{renderOpeningHours(timeRanges)}</Text> */}
    </View>
  );
};

const styles = StyleSheet.create({
  daily_opening_hours_wrapper: {
    flexDirection: 'row',
    borderColor: 'green',
    borderWidth: 5,
  },
  daily_time_ranges_wrapper: {
    flex: 1,
    borderColor: 'dodgerblue',
    borderWidth: 5,
  },
  day_text: {
    width: 100, // ! temp
    borderColor: 'blue',
    borderWidth: 5,
  },
  time_range_text: {
    flex: 1,
    borderColor: 'purple',
    borderWidth: 5,
  },
});

export default DailyOpeningHours;
