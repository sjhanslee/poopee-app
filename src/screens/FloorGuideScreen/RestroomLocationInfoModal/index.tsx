// import React from 'react';
// import { Alert, ImageBackground, Modal, StyleSheet, View } from 'react-native';
// import { Divider, Heading, Icon, Label, Text } from '@atoms';
// import { BOTTOM_INSET, colors, defaultStyles, fontColors } from '@constants';

// ! NOT BEING USED AT THE MOMENT

// interface RestroomLocationInfoModalProps {
//   titleText: string;
//   restroomLocationImageUrl: string;
//   genders: any[];
//   // isVisible: boolean;
//   // onClose: () => void;
// }

// const RestroomLocationInfoModal = ({
//   titleText,
//   restroomLocationImageUrl,
//   genders,
// }: // isVisible,
// // onClose,
// RestroomLocationInfoModalProps) => {
//   return (
//     // <Modal
//     //   animationType={'slide'}
//     //   statusBarTranslucent // android only
//     //   transparent
//     //   visible={isVisible}
//     //   onRequestClose={() => {
//     //     Alert.alert('Modal has been closed.');
//     //     onClose();
//     //   }}
//     // >
//     <View style={styles.modal_content_wrapper}>
//       <ImageBackground source={{ uri: restroomLocationImageUrl }} style={styles.top_background_image_wrapper}>
//         <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//           <Heading
//             text={titleText}
//             // textType={'heading_small'}
//             numberOfLines={1}
//             style={{
//               color: fontColors.WHITE,
//               ...defaultStyles.shadow_dark,
//             }}
//           />
//           <Icon
//             icon={'chevron_right'}
//             iconStyle={{
//               tintColor: fontColors.WHITE,
//               ...defaultStyles.shadow_dark,
//             }}
//           />
//         </View>
//       </ImageBackground>

//       {genders.map((gender) => {
//         const { name, restroomFacilities } = gender;
//         return (
//           <View key={name} style={styles.gender_content_wrapper}>
//             <Icon icon={`gender_${name}`} iconStyle={styles.icon_gender} />
//             <View>
//               {restroomFacilities.map((facility) => {
//                 const { facilityType } = facility;
//                 return (
//                   <Text key={facilityType} style={styles.facility_type_text}>
//                     {facilityType}
//                   </Text>
//                 );
//               })}
//             </View>

//             <Divider isVertical style={styles.divider_long} />

//             <View style={styles.gender_fixtures_content_wrapper}>
//               {restroomFacilities.map((facility) => {
//                 const { facilityType, toiletInfo, urinalInfo, sinkInfo, rooms } = facility;
//                 // console.log('⭐️facility:', JSON.stringify(facility, null, 2));
//                 if (facilityType === 'public') {
//                   return (
//                     <View key={facilityType} style={styles.fixtures_row_wrapper}>
//                       <View style={styles.toilet_row_wrapper}>
//                         {toiletInfo?.standardCount > 0 && (
//                           <View style={styles.fixture_icon_and_count_wrapper}>
//                             <Icon icon={'toilet_standard'} />
//                             <Text>{toiletInfo?.standardCount}</Text>
//                           </View>
//                         )}
//                         {toiletInfo?.accessibleCount > 0 && (
//                           <View style={styles.fixture_icon_and_count_wrapper}>
//                             <Icon icon={'toilet_accessible'} />
//                             <Text>{toiletInfo?.accessibleCount}</Text>
//                           </View>
//                         )}
//                         {toiletInfo?.squatCount > 0 && (
//                           <View style={styles.fixture_icon_and_count_wrapper}>
//                             <Icon icon={'toilet_squat'} />
//                             <Text>{toiletInfo?.squatCount}</Text>
//                           </View>
//                         )}
//                       </View>

//                       <Divider isVertical style={styles.divider_short} />

//                       <View style={styles.urinal_row_wrapper}>
//                         {urinalInfo?.standardCount > 0 && (
//                           <View style={styles.fixture_icon_and_count_wrapper}>
//                             <Icon icon={'urinal_standard'} />
//                             <Text>{urinalInfo?.standardCount}</Text>
//                           </View>
//                         )}
//                         {urinalInfo?.hasTroughUrinal && (
//                           <View style={styles.fixture_icon_and_count_wrapper}>
//                             <Icon icon={'urinal_trough'} />
//                           </View>
//                         )}
//                       </View>
//                     </View>
//                   );
//                 }
//                 if (facilityType === 'private') {
//                   return (
//                     <View key={facilityType} style={styles.fixtures_row_wrapper}>
//                       <View style={styles.room_count_wrapper}>
//                         <Text>{rooms.length} rooms</Text>
//                       </View>

//                       {rooms.some(
//                         (room) =>
//                           room.toiletInfo.standardCount > 0 ||
//                           room.toiletInfo.accessibleCount > 0 ||
//                           room.toiletInfo.squatCount > 0,
//                       ) && <Divider isVertical style={styles.divider_short} />}

//                       <View style={styles.toilet_row_wrapper}>
//                         {rooms.some((room) => room.toiletInfo.standardCount > 0) && (
//                           <Icon icon={'toilet_standard'} iconStyle={styles.icon_private_fixture} />
//                         )}
//                         {rooms.some((room) => room.toiletInfo.accessibleCount > 0) && (
//                           <Icon icon={'toilet_accessible'} iconStyle={styles.icon_private_fixture} />
//                         )}
//                         {rooms.some((room) => room.toiletInfo.squatCount > 0) && (
//                           <Icon icon={'toilet_squat'} iconStyle={styles.icon_private_fixture} />
//                         )}
//                       </View>

//                       {rooms.some((room) => room.urinalInfo.standardCount > 0 || room.urinalInfo.hasTroughUrinal) && (
//                         <Divider isVertical style={styles.divider_short} />
//                       )}

//                       <View style={styles.urinal_row_wrapper}>
//                         {rooms.some((room) => room.urinalInfo.standardCount > 0) && (
//                           <Icon icon={'urinal_standard'} iconStyle={styles.icon_private_fixture} />
//                         )}
//                         {rooms.some((room) => room.urinalInfo.hasTroughUrinal) && (
//                           <Icon icon={'urinal_trough'} iconStyle={styles.icon_private_fixture} />
//                         )}
//                       </View>
//                     </View>
//                   );
//                 }
//               })}
//             </View>
//           </View>
//         );
//       })}
//     </View>
//     // </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modal_content_wrapper: {
//     position: 'absolute',
//     bottom: 0,
//     width: '100%',
//     paddingBottom: BOTTOM_INSET,
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     // borderColor: 'blue',
//     // borderWidth: 1,
//     backgroundColor: colors.WHITE,
//     overflow: 'hidden',
//     zIndex: 100,
//   },
//   top_background_image_wrapper: {
//     justifyContent: 'flex-end',
//     height: 100,
//     paddingHorizontal: 16,
//     paddingBottom: 16,
//   },
//   gender_content_wrapper: {
//     flexDirection: 'row',
//     marginTop: 16,
//     marginHorizontal: 16,
//     // borderColor: 'red',
//     // borderWidth: 1,
//   },
//   icon_gender: {
//     marginTop: 8,
//     marginRight: 8,
//     // borderColor: 'black',
//     // borderWidth: 1,
//   },
//   facility_type_text: {
//     flex: 1,
//     marginVertical: 8,
//     // borderColor: 'green',
//     // borderWidth: 1,
//   },
//   divider_long: {
//     width: 1,
//     marginRight: 12,
//     marginLeft: 16,
//   },
//   divider_short: {
//     width: 1,
//     marginHorizontal: 4,
//   },
//   gender_fixtures_content_wrapper: {
//     flex: 1,
//     // borderColor: 'orange',
//     // borderWidth: 1,
//   },
//   fixtures_row_wrapper: {
//     flexDirection: 'row',
//     marginVertical: 8,
//     // borderColor: 'dodgerblue',
//     // borderWidth: 1,
//   },
//   room_count_wrapper: {
//     flexDirection: 'row',
//     marginHorizontal: 4,
//     // borderColor: 'red',
//     // borderWidth: 1,
//   },
//   toilet_row_wrapper: {
//     flexDirection: 'row',
//     // borderColor: 'blue',
//     // borderWidth: 1,
//   },
//   urinal_row_wrapper: {
//     flexDirection: 'row',
//     // borderColor: 'green',
//     // borderWidth: 1,
//   },
//   fixture_icon_and_count_wrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginHorizontal: 4,
//     // borderColor: 'red',
//     // borderWidth: 1,
//   },
//   icon_private_fixture: {
//     marginHorizontal: 4,
//     // borderColor: 'black',
//     // borderWidth: 1,
//   },
// });

// export default RestroomLocationInfoModal;
