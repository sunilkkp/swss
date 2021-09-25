/* eslint-disable react-native/no-inline-styles */
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { View, Text, Button } from 'native-base';
import { Dimensions } from 'react-native';
import React from 'react';

const CustomActionSheet = props => {
  const gpsEnable = () => {
    return (
      <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: '#fff' }}>Please enable your GPS. then click retry</Text>
        <Button style={{ alignSelf: 'center', marginTop: 20 }} onPress={props.action.enableGPS}>
          <Text>Retry</Text>
        </Button>
      </View>
    );
  };

  const shiftdata = () => {
    return (
      <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: '#fff' }}>Unable to fetch shift data</Text>
        <Button style={{ alignSelf: 'center', marginTop: 20 }} onPress={props.action.enableGPS}>
          <Text>Retry</Text>
        </Button>
      </View>
    );
  };

  const content = () => {
    switch (props.content) {
      case 'GPSENABLE':
        return gpsEnable();
      case 'SHIFTDATA':
        return shiftdata();
      default:
        break;
    }
  };

  return (
    <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 999999, top: 0, left: 0, bottom: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.8)', width: Dimensions.get('window').width, height: Dimensions.get('window').height }}>
      <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
        {content()}
      </OrientationLoadingOverlay>
    </View>
  );
};

export default CustomActionSheet;
