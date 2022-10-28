export const isOpeningOrClosingSoon = (currentTime: string, openOrCloseTime: string) => {
  console.log('currentTime:', currentTime);
  console.log('openOrCloseTime:', openOrCloseTime);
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
  console.log('⏰ diffHours:', diffHours);
  console.log('⏰ diffMinutes:', diffMinutes);
  console.log('⏰ isOpeningOrClosingSoon diffHoursAndMinutes:', diffHoursAndMinutes);

  const MINUTES_LEFT = '00:15';
  const opensOrClosesSoon = diffHoursAndMinutes <= MINUTES_LEFT;
  return opensOrClosesSoon;
};

// export const isOpeningSoon = (currentTime: string, openTime: string) => {
//   const currentHours = currentTime.split(':')[0];
//   const currentMinutes = currentTime.split(':')[1];
//   const openingHours = openTime.split(':')[0];
//   const openingMinutes = openTime.split(':')[1];
//   const currentTimeInUtcFormat = new Date(0, 0, 0, currentHours, currentMinutes);
//   const openTimeInUtcFormat = new Date(0, 0, 0, openingHours, openingMinutes);
//   const difference = new Date(openTimeInUtcFormat - currentTimeInUtcFormat); // ! naming
//   const diffHoursAndMinutes = difference.getUTCHours() + ':' + difference.getUTCMinutes();
//   console.log('⏰ is opening in:', diffHoursAndMinutes);

//   const MINUTES_LEFT = '0:15';
//   const opensSoon = diffHoursAndMinutes <= MINUTES_LEFT;
//   return opensSoon;
// };

// export const isClosingSoon = (currentTime: string, closeTime: string) => {
//   const currentHours = currentTime.split(':')[0];
//   const currentMinutes = currentTime.split(':')[1];
//   const closingHours = closeTime.split(':')[0];
//   const closingMinutes = closeTime.split(':')[1];
//   const currentTimeInUtcFormat = new Date(0, 0, 0, currentHours, currentMinutes);
//   const closeTimeInUtcFormat = new Date(0, 0, 0, closingHours, closingMinutes);
//   const difference = new Date(closeTimeInUtcFormat - currentTimeInUtcFormat); // ! naming
//   const diffHoursAndMinutes = difference.getUTCHours() + ':' + difference.getUTCMinutes();
//   console.log('⏰ is closing in:', diffHoursAndMinutes);

//   const MINUTES_LEFT = '0:15';
//   const closesSoon = diffHoursAndMinutes <= MINUTES_LEFT;
//   return closesSoon;
// };
