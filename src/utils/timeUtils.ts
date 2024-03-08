import { FIFTEEN_MINUTES, FIFTEEN_MINUTES_BEFORE_MIDNIGHT, MIDNIGHT, ONE_MINUTE_BEFORE_MIDNIGHT } from '@constants';

export const getCurrentTime = (where: string) => {
  const now = new Date();
  const currentDay = now.getDay();
  const currentHour = now.getHours().toString().padStart(2, '0');
  const currentMinute = now.getMinutes().toString().padStart(2, '0');
  const currentTime = `${currentHour}:${currentMinute}`;

  // const currentSecond = now.getSeconds().toString().padStart(2, '0');
  // console.log(where, 'getCurrentTime CURRENT TIME:', currentTime + ':' + currentSecond);

  return { day: currentDay, time: currentTime };
};

export const isOpeningOrClosingSoon = (currentTime: string, openOrCloseTime: string) => {
  // console.log('currentTime:', currentTime);
  // console.log('openOrCloseTime:', openOrCloseTime);
  const currentHours = currentTime.split(':')[0];
  const currentMinutes = currentTime.split(':')[1];
  const openingOrClosingHours = openOrCloseTime.split(':')[0];
  const openingOrClosingMinutes = openOrCloseTime.split(':')[1];
  const currentTimeInUtcFormat = new Date(0, 0, 0, currentHours, currentMinutes);
  const openOrCloseTimeInUtcFormat = new Date(0, 0, 0, openingOrClosingHours, openingOrClosingMinutes);
  const difference = new Date(openOrCloseTimeInUtcFormat - currentTimeInUtcFormat); // ! naming
  const diffHours = String(difference.getUTCHours()).padStart(2, '0');
  const diffMinutes = String(difference.getUTCMinutes()).padStart(2, '0');
  const diffHoursAndMinutes = diffHours + ':' + diffMinutes;
  // console.log('⏰ diffHours:', diffHours);
  // console.log('⏰ diffMinutes:', diffMinutes);
  // console.log('⏰ isOpeningOrClosingSoon diffHoursAndMinutes:', diffHoursAndMinutes);

  const opensOrClosesSoon = diffHoursAndMinutes <= FIFTEEN_MINUTES;
  return opensOrClosesSoon;
};

// todo: refactor or delete (if not used)
export const getOpenStatus = (currentTime: string, openingHoursForTodayAndTomorrow: any) => {
  let openStatus = '';
  const todaysIndex = 0;
  const tomorrowsIndex = 1;
  const todaysTimeRanges = openingHoursForTodayAndTomorrow[todaysIndex].timeRanges;
  const tomorrowsTimeRanges = openingHoursForTodayAndTomorrow[tomorrowsIndex].timeRanges;

  todaysTimeRanges.some((timeRange, index, array) => {
    const { openTime, closeTime } = timeRange;
    const isWithinTimeRange = openTime <= currentTime && currentTime < closeTime; // ! delete isWithinTimeRange-related code?
    // console.log('==================');
    // console.log(index, 'isWithinTimeRange:', isWithinTimeRange);
    // * OPEN
    if (isWithinTimeRange) {
      const isClosingSoon = isOpeningOrClosingSoon(currentTime, closeTime);
      // console.log('🔥 isClosingSoon:', isClosingSoon);
      // * closes soon
      if (isClosingSoon) {
        // console.log('currentTime >= 23:45', currentTime >= FIFTEEN_MINUTES_BEFORE_MIDNIGHT);
        // * current time is 11:45pm or later
        if (currentTime >= FIFTEEN_MINUTES_BEFORE_MIDNIGHT) {
          const isOpenUntilMidnight = array[array.length - 1].closeTime === ONE_MINUTE_BEFORE_MIDNIGHT;
          const isOpenTomorrowAtMidnight = tomorrowsTimeRanges[0].openTime === MIDNIGHT;
          const isOpenPastMidnight = isOpenUntilMidnight && isOpenTomorrowAtMidnight; // ! need better name since places closing at midnight also count
          // console.log('🔥 isOpenPastMidnight:', isOpenPastMidnight);
          // * place is open past midnight (or closes at 00:00)
          if (isOpenPastMidnight) {
            const tomorrowsCloseTime = tomorrowsTimeRanges[0].closeTime;
            const isClosingSoonAfterMidnight = isOpeningOrClosingSoon(currentTime, tomorrowsCloseTime);
            // console.log('🔥 isClosingSoonAfterMidnight:', isClosingSoonAfterMidnight);
            if (isClosingSoonAfterMidnight) {
              // console.log(index, '✅ PAST 11:45 AND OPEN BUT CLOSES IN 15 MINUTES');
              openStatus = 'closes_soon';
              return true;
            } else {
              // console.log(index, '✅ PAST 11:45 AND OPEN !!!!!');
              openStatus = 'open';
              return true;
            }
          } else {
            // console.log(index, '✅ PAST 11:45 AND CLOSES BEFORE MIDNIGHT'); // ! delete else statement, don't need this
          }
        }
        // console.log(index, '✅ OPEN BUT CLOSES IN 15 MINUTES');
        openStatus = 'closes_soon';
        // console.log('openStatus:', openStatus);
        return true; // !
      }
      // * open
      else {
        // console.log(index, '✅ 그냥 OPEN !!!!!');
        openStatus = 'open';
        // console.log('openStatus:', openStatus);
        return true; // !
      }
    }
    // * CLOSED
    else {
      // * rare case when it's 00:00 and the place closes at 00:00
      // ! messy
      if (currentTime === MIDNIGHT && openTime === closeTime) {
        // console.log('ITS MIDNIGHT AND THE PLACE CLOSES AT MIDNIGHT');
        openStatus = 'closed';
        return true;
      }
      // * opens soon
      const isOpeningSoon = isOpeningOrClosingSoon(currentTime, openTime);
      // console.log('🔥 isOpeningSoon:', isOpeningSoon, currentTime, openTime);
      if (isOpeningSoon) {
        // console.log(index, '✅ CLOSED BUT OPENS IN 15 MINUTES');
        openStatus = 'opens_soon';
        // console.log('openStatus:', openStatus);
        // return true; // !
      }
      // * closed
      else {
        // console.log(index, '✅ 그냥 CLOSED !!!!!');
        openStatus = 'closed';
        // console.log('openStatus:', openStatus);
        // return true; // !
      }
    }
  });
  // console.log('✅✅✅ openStatus:', openStatus);
  return openStatus;
};

// ! rename to timeAgo?
export const getElapsedTime = (dateString: string) => {
  const currentDate = new Date();
  const inputDate = new Date(dateString); // * submission date
  const timeDifference = currentDate.getTime() - inputDate.getTime();
  const seconds = Math.floor(timeDifference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.round(days / 30); // * changed to Math.round because Math.floor is showing '0' for 28 days, 4 weeks
  const years = Math.floor(days / 365);

  // if (dateString === '2023-04-14T13:36:57.312Z') {
  //   console.log(
  //     '⭐️⭐️⭐️ timeDifference',
  //     timeDifference,
  //     'seconds',
  //     seconds,
  //     'minutes',
  //     minutes,
  //     'hours',
  //     hours,
  //     'days',
  //     days,
  //     'weeks',
  //     weeks,
  //     'months',
  //     months,
  //     'years',
  //     years,
  //   );
  // }
  // todo: research right way to integrate internationalization
  // const formatter = new Intl.PluralRules('en-US', { type: 'ordinal' });
  // const plural = formatter.select(seconds);

  // const message = `${seconds} ${plural === 'one' ? 'second' : 'seconds'} ago`;
  // console.log('😎😎😎😎😎😎 MESSAGE:', message);

  switch (true) {
    case seconds < 60:
      return seconds + ' ' + (seconds === 1 ? 'second ago' : 'seconds ago');
    case minutes < 60:
      return minutes + ' ' + (minutes === 1 ? 'minute ago' : 'minutes ago');
    case hours < 24:
      return hours + ' ' + (hours === 1 ? 'hour ago' : 'hours ago');
    case days < 7:
      return days + ' ' + (days === 1 ? 'day ago' : 'days ago');
    case weeks < 4:
      return weeks + ' ' + (weeks === 1 ? 'week ago' : 'weeks ago');
    case months < 24:
      // case months < 12:
      return months + ' ' + (months === 1 ? 'month ago' : 'months ago');
    default:
      return years + ' ' + (years === 1 ? 'year ago' : 'years ago');
  }
};

export const getTimeDifference = (time1: string, time2: string): string => {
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
