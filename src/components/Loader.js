/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { View } from 'react-native';
import { UIActivityIndicator } from 'react-native-indicators';
import React, { useContext, useEffect } from 'react';

const Loader = () => {
  return (
    <View style={{ zIndex: 9998, position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
        <View>
          <UIActivityIndicator animating={true} size={45} color={'#302369'} />
        </View>
      </OrientationLoadingOverlay>
    </View>
  );
};

export default Loader;
