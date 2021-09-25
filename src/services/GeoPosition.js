import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useContext } from 'react';
// import { Dimensions } from 'react-native';

// const initCurrentPosition = {
//   longitude: 76.717873,
//   latitude: 30.704649,
//   latitudeDelta: 0.0122,
//   longitudeDelta: (Dimensions.get('window').width / Dimensions.get('window').height) * 0.0122,
// };

// var initCurrentPosition = {
//   latitude: 30.709557038793353,
//   longitude: 76.6890195771468,
//   latitudeDelta: 0.002,
//   longitudeDelta: 0.002,
// };

const GeoContext = React.createContext();
const SetGeoContext = React.createContext();

export function useGeoPosition() {
  return useContext(GeoContext);
}

export function useUpdateGeoPosition() {
  return useContext(SetGeoContext);
}

const GeoPosition = ({ children }) => {
  const [currentPosition, setCurrentPosition] = useState(null);
  const updateCurrentPosition = value => {
    var initCurrentPosition = {
      latitude: value.latitude,
      longitude: value.longitude,
      latitudeDelta: 0.002,
      longitudeDelta: 0.002,
    };
    setCurrentPosition(initCurrentPosition);
    try {
      let stringState = JSON.stringify(initCurrentPosition);
      AsyncStorage.setItem('localstate', stringState);
    } catch (e) {
      console.log('saving async storage issue', e);
    }
  };

  return (
    <GeoContext.Provider value={currentPosition}>
      <SetGeoContext.Provider value={updateCurrentPosition}>{children}</SetGeoContext.Provider>
    </GeoContext.Provider>
  );
};

export default GeoPosition;
