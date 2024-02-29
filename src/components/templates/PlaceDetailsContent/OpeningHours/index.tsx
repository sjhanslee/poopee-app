import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, Button, Icon } from '@atoms';
import DailyOpeningHours from './DailyOpeningHours';
import { colors, MIDNIGHT, ONE_MINUTE_BEFORE_MIDNIGHT } from '@constants';
import { useTranslation } from '@hooks';
import { OpenStatus } from '@types';

const TWENTY_FOUR_HOURS: number = 24;
const FIFTEEN_MINUTES: string = '00:15';

type OpeningHoursProps = {
  openingHours: any[];
  // openingHours: {openTime: string, closeTime: string}[];
};

const OpeningHours = ({ openingHours }: OpeningHoursProps) => {
  const { t } = useTranslation();

  const [showWeeklyOpeningHours, setShowWeeklyOpeningHours] = useState(false);
  const [openStatus, setOpenStatus] = useState<OpenStatus | ''>('');
  const [shownDayAndTimeRange, setShownDayAndTimeRange] = useState({
    dayNumber: 0,
    openTime: '00:00', // '10:00', if closed -> '', if open 24 hours -> '00:00'
    closeTime: '00:00', // '22:00' if closed -> '' if open 24 hours -> '00:00' or '24:00'
  });

  const currentDate = new Date();
  const currentDay = currentDate.getDay();
  const currentHour = currentDate.getHours().toString().padStart(2, '0');
  const currentMinute = currentDate.getMinutes().toString().padStart(2, '0');
  const currentTime = `${currentHour}:${currentMinute}`;
  const timeRangesForToday = openingHours[currentDay].timeRanges;
  const timeRangesForYesterday = openingHours[currentDay === 0 ? 6 : currentDay - 1].timeRanges;
  const finalTimeRangeForYesterday = timeRangesForYesterday[timeRangesForYesterday.length - 1];
  const isPlaceOpenPastMidnightFromYesterday =
    finalTimeRangeForYesterday.openTime > finalTimeRangeForYesterday.closeTime;
  const isClosedToday = timeRangesForToday.length === 0;
  const hasTwoOrMoreTimeRangesForToday = timeRangesForToday.length > 1;
  const firstTimeRangeForToday = timeRangesForToday[0];
  const secondTimeRangeForToday = timeRangesForToday[1];

  useEffect(() => {
    getOpenStatus();
  }, []);

  const toggleWeeklyOpeningHoursVisibilityState = () => {
    setShowWeeklyOpeningHours((prevState) => !prevState);
  };

  // ! delete
  // time1 = current time, time2 = openTime/closeTime
  // NOTE: time2 must be later than time1
  // const getTimeDifference = (time1: string, time2: string) => {
  //   // https://stackoverflow.com/a/12193453
  //   var ary1 = time1.split(':'),
  //     ary2 = time2.split(':');
  //   var minsdiff =
  //     parseInt(ary2[0], 10) * 60 + parseInt(ary2[1], 10) - parseInt(ary1[0], 10) * 60 - parseInt(ary1[1], 10);
  //   const result = String(100 + Math.floor(minsdiff / 60)).substr(1) + ':' + String(100 + (minsdiff % 60)).substr(1);
  //   console.log('RESULT:', result);
  //   return result;

  //   // var t1 = '12:04'.split(':'),
  //   //   t2 = '3:45'.split(':');
  //   // var d1 = new Date(0, 0, 0, t1[0], t1[1]),
  //   //   d2 = new Date(0, 0, 0, t2[0], t2[1]);
  //   // var diff = new Date(d1 - d2);
  // };

  const getTimeDifference = (time1: string, time2: string): string => {
    const t1 = new Date(`1970-01-01T${time1}`).getTime();
    const t2 = new Date(`1970-01-01T${time2}`).getTime();
    const diffInMilliseconds = t2 - t1;

    // Create a new Date object from milliseconds
    const date = new Date(diffInMilliseconds);

    // Extract hours and minutes
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');

    const RESULT = `${hours}:${minutes}`;
    // Return the time string in 'hh:mm' format
    return RESULT;
  };

  // todo: refactor 2/26/2024
  // todo: add logic for places open 24 hours a day
  const getOpenStatus = () => {
    // * if place is open past midnight from yesterday's final time range & isn't closed yet
    if (isPlaceOpenPastMidnightFromYesterday && currentTime < finalTimeRangeForYesterday.closeTime) {
      // console.log('MEEEEE 000');  // ! delete
      setShownDayAndTimeRange({
        dayNumber: currentDay === 0 ? 6 : currentDay - 1,
        openTime: finalTimeRangeForYesterday.openTime,
        closeTime: finalTimeRangeForYesterday.closeTime,
      });
      if (getTimeDifference(currentTime, finalTimeRangeForYesterday.closeTime) <= FIFTEEN_MINUTES) {
        // if place closes within 15min
        // console.log('🔥');  // ! delete
        return setOpenStatus('closes_soon');
      }
      return setOpenStatus('open'); // if place doesn't close within 15min
    }

    // * if place is closed for the day
    if (isClosedToday) {
      setShownDayAndTimeRange({ dayNumber: currentDay, openTime: '', closeTime: '' });
      // setShownDayAndTimeRange((prev) => ({ ...prev, dayNumber: currentDay })); // ! delete
      return setOpenStatus('closed');
    }

    // * if place is open more than once for the day
    if (hasTwoOrMoreTimeRangesForToday) {
      // * 1️⃣ before first openTime
      if (currentTime < firstTimeRangeForToday.openTime) {
        // console.log('MEEEE 1');  // ! delete
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: firstTimeRangeForToday.openTime,
          closeTime: firstTimeRangeForToday.closeTime,
        });
        // if place opens within 15min
        if (getTimeDifference(currentTime, firstTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
          return setOpenStatus('opens_soon');
        }
        return setOpenStatus('closed'); // if place doesn't open within 15min
      } else if (firstTimeRangeForToday.openTime <= currentTime && currentTime < firstTimeRangeForToday.closeTime) {
        // * 2️⃣ during first opening hours
        // console.log('MEEEE 2');  // ! delete
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: firstTimeRangeForToday.openTime,
          closeTime: firstTimeRangeForToday.closeTime,
        });
        if (getTimeDifference(currentTime, firstTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
          // if place closes within 15min
          return setOpenStatus('closes_soon');
        }
        return setOpenStatus('open'); // if place doesn't close within 15min
      } else if (firstTimeRangeForToday.closeTime <= currentTime && currentTime < secondTimeRangeForToday.openTime) {
        // * 3️⃣ after first closeTime, before second openTime
        // console.log('MEEEE 3');  // ! delete
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: secondTimeRangeForToday.openTime,
          closeTime: secondTimeRangeForToday.closeTime,
        });
        // if place opens again within 15min
        if (getTimeDifference(currentTime, secondTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
          return setOpenStatus('opens_soon');
        }
        return setOpenStatus('closed'); // if place doesn't open again within 15min
      } else if (secondTimeRangeForToday.openTime <= currentTime && currentTime < secondTimeRangeForToday.closeTime) {
        // * 4️⃣ during second opening hours
        // console.log('MEEEE 4');  // ! delete
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: secondTimeRangeForToday.openTime,
          closeTime: secondTimeRangeForToday.closeTime,
        });
        if (getTimeDifference(currentTime, secondTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
          // if place closes again within 15min
          return setOpenStatus('closes_soon');
        }
        return setOpenStatus('open'); // if place doesn't close again within 15min
      } else if (secondTimeRangeForToday.openTime > secondTimeRangeForToday.closeTime) {
        // * 5️⃣ if place is open past midnight
        // console.log('MEEEE 5');  // ! delete
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: secondTimeRangeForToday.openTime,
          closeTime: secondTimeRangeForToday.closeTime,
        });
        const closeHourPlusTwentyFourHours =
          Number(secondTimeRangeForToday.closeTime.split(':')[0]) + TWENTY_FOUR_HOURS;
        const reformattedCloseTime =
          closeHourPlusTwentyFourHours + ':' + secondTimeRangeForToday.closeTime.split(':')[1]; // closeTime + 24
        // console.log('reformattedCloseTime:', reformattedCloseTime);  // ! delete
        if (getTimeDifference(currentTime, reformattedCloseTime) <= FIFTEEN_MINUTES) {
          // if place closes again within 15min
          return setOpenStatus('closes_soon');
        }
        return setOpenStatus('open'); // if place doesn't close again within 15min
      } else {
        // * 6️⃣ after second closeTime
        // console.log('MEEEE 6');  // ! delete
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: secondTimeRangeForToday.openTime,
          closeTime: secondTimeRangeForToday.closeTime,
        });
        return setOpenStatus('closed'); // closed for the day
      }
    }

    // * standard, place has one time range for the day
    setShownDayAndTimeRange({
      dayNumber: currentDay,
      openTime: firstTimeRangeForToday.openTime,
      closeTime: firstTimeRangeForToday.closeTime,
    });
    // * 1️⃣ before openTime
    if (currentTime < firstTimeRangeForToday.openTime) {
      // if place opens within 15min
      if (getTimeDifference(currentTime, firstTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
        return setOpenStatus('opens_soon');
      }
      return setOpenStatus('closed'); // if place doesn't open within 15min
    } else if (firstTimeRangeForToday.openTime <= currentTime && currentTime < firstTimeRangeForToday.closeTime) {
      // * 2️⃣ during opening hours
      if (getTimeDifference(currentTime, firstTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
        // if place closes within 15min
        return setOpenStatus('closes_soon');
      }
      return setOpenStatus('open'); // if place doesn't close within 15min
    } else if (firstTimeRangeForToday.openTime > firstTimeRangeForToday.closeTime) {
      // * 3️⃣ if place is open past midnight
      const closeHourPlusTwentyFourHours = Number(firstTimeRangeForToday.closeTime.split(':')[0]) + TWENTY_FOUR_HOURS;
      const reformattedCloseTime = closeHourPlusTwentyFourHours + ':' + firstTimeRangeForToday.closeTime.split(':')[1]; // closeTime + 24
      if (getTimeDifference(currentTime, reformattedCloseTime) <= FIFTEEN_MINUTES) {
        // if place closes within 15min
        return setOpenStatus('closes_soon');
      }
      return setOpenStatus('open'); // if place doesn't close within 15min
    } else {
      // * 4️⃣ after closeTime
      return setOpenStatus('closed'); // closed for the day
    }
    // if (isClosedToday) return 'temporarily_closed';
    // if (isClosedToday) return 'permanently_closed';
  };

  // ! delete
  // const getDay = (dayNumber: number) => {
  //   switch (dayNumber) {
  //     case 0:
  //       return 'sunday';
  //     case 1:
  //       return 'monday';
  //     case 2:
  //       return 'tuesday';
  //     case 3:
  //       return 'wednesday';
  //     case 4:
  //       return 'thursday';
  //     case 5:
  //       return 'friday';
  //     case 6:
  //       return 'saturday';
  //     default: // do nothing
  //       break;
  //   }
  // };

  // ! delete?
  // todo: need to make this function more advanced (consider 24-hour time, am/pm, language, etc.)
  // const getFormattedOpeningHours = (openTime: string, closeTime: string) => {
  //   // const amOrPm =
  //   return `${openTime} - ${closeTime}`;
  // };

  // ! delete
  // const getFormattedDayAndOpeningHours = () => {
  //   // console.log('✅ getFormattedDayAndOpeningHours');
  //   const formattedDayAndOpeningHours = openingHours?.map((day, dayIndex, daysArray) => {
  //     const { dayNumber, timeRanges } = day;

  //     // * formatting time ranges for each day
  //     const formattedTimeRanges = timeRanges.map((timeRange, timeRangeIndex, timeRangesArray) => {
  //       const { openTime, closeTime } = timeRange;

  //       // * opens at midnight, but also was open until midnight the previous day (i.e. opens all night)
  //       const opensAtMidnight = openTime === MIDNIGHT;
  //       if (opensAtMidnight) {
  //         const previousDayIndex = dayIndex === 0 ? 6 : dayIndex - 1;
  //         const timeRangesForPreviousDay = daysArray[previousDayIndex]?.timeRanges;
  //         const lastCloseTimeForPreviousDay = timeRangesForPreviousDay[timeRangesForPreviousDay?.length - 1]?.closeTime;
  //         const wasOpenPreviousDayUntilMidnight = lastCloseTimeForPreviousDay === ONE_MINUTE_BEFORE_MIDNIGHT;
  //         if (wasOpenPreviousDayUntilMidnight) {
  //           const isOnlyTimeRangeOfDay = timeRangesArray.length === 1;
  //           if (isOnlyTimeRangeOfDay) {
  //             return 'closed_1';
  //           }
  //           return; // * timeRange becomes 'null' (still in the array)
  //         }
  //       }

  //       // * is open until midnight, but also opens at midnight the next day (i.e. opens all night)
  //       const isOpenUntilMidnight = closeTime === ONE_MINUTE_BEFORE_MIDNIGHT;
  //       if (isOpenUntilMidnight) {
  //         const nextDayIndex = dayIndex === 6 ? 0 : dayIndex + 1;
  //         const firstTimeRangeForNextDay = daysArray[nextDayIndex]?.timeRanges[0];
  //         const opensNextDayAtMidnight = firstTimeRangeForNextDay?.openTime === MIDNIGHT;
  //         if (opensNextDayAtMidnight) {
  //           return getFormattedOpeningHours(openTime, firstTimeRangeForNextDay?.closeTime);
  //         }
  //       }

  //       // * default
  //       return getFormattedOpeningHours(openTime, closeTime);
  //     });

  //     // console.log('formattedTimeRanges:', JSON.stringify(formattedTimeRanges, null, 2));
  //     // todo: refactor this object
  //     return {
  //       dayName: t(`opening_hours.days.${dayNumber}`),
  //       // dayName: getDay(dayNumber),
  //       timeRanges: formattedTimeRanges,
  //       // timeRanges: !timeRanges.length ? ['closed_2'] : formattedTimeRanges,
  //     };
  //   });

  //   // console.log('formattedDayAndOpeningHours:', JSON.stringify(formattedDayAndOpeningHours, null, 2));
  //   return formattedDayAndOpeningHours;
  // };

  return (
    <View style={styles.opening_hours_wrapper}>
      <View style={styles.opening_hours_top_wrapper}>
        <Icon icon={'clock'} color="black" iconStyle={styles.icon_left} />
        <Badge
          text={t(`opening_hours.${openStatus}`)}
          isBoldText
          textStyle={{
            color:
              openStatus === 'open'
                ? colors.GREEN
                : openStatus === 'opens_soon' || openStatus === 'closes_soon'
                ? colors.ORANGE
                : colors.RED,
          }} // ! change text color dynamically
          wrapperStyle={styles.badge_open_status}
        />
        <Button
          text={
            t(`opening_hours.days_abbreviated.${shownDayAndTimeRange.dayNumber}`) +
            ' ' +
            (!shownDayAndTimeRange.openTime && !shownDayAndTimeRange.closeTime // openTime: '', closeTime: '' aka place is closed
              ? t('opening_hours.closed')
              : shownDayAndTimeRange.openTime + ' – ' + shownDayAndTimeRange.closeTime)
          }
          // text={'Sun 10AM - 11PM'} // ! delete
          iconRight={showWeeklyOpeningHours ? 'chevron_up' : 'chevron_down'}
          buttonType={'text'}
          onPress={toggleWeeklyOpeningHoursVisibilityState}
          // buttonStyle={{ borderColor: 'blue', borderWidth: 1 }}
        />
      </View>

      {showWeeklyOpeningHours && (
        <View style={styles.weekly_opening_hours_wrapper}>
          {openingHours?.map((day) => {
            const { dayNumber, timeRanges } = day;
            return (
              <DailyOpeningHours
                key={dayNumber}
                dayNumber={dayNumber}
                timeRanges={timeRanges}
                isToday={dayNumber === currentDay}
              />
            );
          })}
          {/* {getFormattedDayAndOpeningHours()?.map((day) => { // ! delete
            // console.log('day:', JSON.stringify(day, null, 2));
            const { dayName, timeRanges } = day;
            return <DailyOpeningHours key={dayName} dayName={dayName} timeRanges={timeRanges} />;
          })} */}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  opening_hours_wrapper: {
    // marginBottom: 16,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  opening_hours_top_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  icon_left: {
    marginRight: 16,
  },
  badge_open_status: {
    // marginRight: 12,
    // marginRight: 16,
  },
  weekly_opening_hours_wrapper: {
    // marginTop: 16, // 8
    marginLeft: 40,
    // borderColor: 'yellow',
    // borderWidth: 1,
    // backgroundColor: colors.GRAY_LINE_1,
  },
});

export default OpeningHours;
