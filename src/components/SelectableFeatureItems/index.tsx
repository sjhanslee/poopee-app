// import React, { forwardRef, useEffect, useState } from 'react';
// import { StyleSheet, View } from 'react-native';
// import NewFeatureItems from '../NewFeatureItems';

// export type SelectableFeatureItemsHandle = {
//   value: string | string[];
//   getValue: () => string | string[];
// };

// interface SelectableFeatureItemsProps {
//   labelText: string;
//   allFeatures: any[];
//   currentlySelectedFeatures: any[];
// }

// const SelectableFeatureItems = forwardRef(
//   ({ labelText, allFeatures, currentlySelectedFeatures }: SelectableFeatureItemsProps, ref) => {
//     const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

//     // useEffect(() => {
//     //   if (canOnlySelectOne) {
//     //     // * if 'null', return since we don't want an array like [null]
//     //     if (!currentStatus) return;
//     //     // * else, wrap string in array
//     //     setSelectedFeatures([currentStatus]);
//     //   } else {
//     //     setSelectedFeatures(currentList); // todo: fix typescript warning
//     //   }
//     // }, []);

//     return (
//       <View style={styles.wrapper}>
//         <NewFeatureItems
//           labelText={labelText}
//           allFeatures={allFeatures}
//           currentFeatures={currentlySelectedFeatures}
//           // onPressItem={() => console.log('DO SOMETHING')}
//         />
//       </View>
//     );
//   },
// );

// const styles = StyleSheet.create({
//   wrapper: {},
// });

// export default SelectableFeatureItems;
