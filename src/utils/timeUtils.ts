import { FIFTEEN_MINUTES, FIFTEEN_MINUTES_BEFORE_MIDNIGHT, MIDNIGHT, ONE_MINUTE_BEFORE_MIDNIGHT } from '@constants';

export const getCurrentTime = () => {
  // console.log('⏰ ⏰ ⏰ ⏰ ⏰');
  const now = new Date();
  const currentHours = String(now.getHours()).padStart(2, '0');
  const currentMinutes = String(now.getMinutes()).padStart(2, '0');

  return `${currentHours}:${currentMinutes}`;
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
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  // if (seconds < 60) {
  //   return seconds + ' ' + 'seconds_ago';
  // } else if (minutes < 60) {
  //   return minutes + ' ' + 'minutes_ago';
  // } else if (hours < 24) {
  //   return hours + ' ' + 'hours_ago';
  // } else if (days < 7) {
  //   return days + ' ' + 'days_ago';
  // } else if (weeks < 4) {
  //   return weeks + ' ' + 'weeks_ago';
  // } else if (months < 12) {
  //   return months + ' ' + 'months_ago';
  // } else {
  //   return years + ' ' + 'years_ago';
  // }

  switch (true) {
    case seconds < 60:
      return seconds + ' ' + 'seconds_ago';
    case minutes < 60:
      return minutes + ' ' + 'minutes_ago';
    case hours < 24:
      return hours + ' ' + 'hours_ago';
    case days < 7:
      return days + ' ' + 'days_ago';
    case weeks < 4:
      return weeks + ' ' + 'weeks_ago';
    case months < 12:
      return months + ' ' + 'months_ago';
    default:
      return years + ' ' + 'years_ago';
  }
};
