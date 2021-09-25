/* eslint-disable eqeqeq */
/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import MapView from 'react-native-maps';
import { View, useWindowDimensions, Dimensions } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import React, { useEffect } from 'react';
import { UIActivityIndicator } from 'react-native-indicators';
import { useStore, useUpdateStore } from '../services/Store';
import { useSystem, useUpdateSystem } from '../services/System';
import { useGeoPosition, useUpdateGeoPosition } from '../services/GeoPosition';

const MapBOX = () => {
  const state = useStore();
  const setState = useUpdateStore();
  const system = useSystem();
  const setSystem = useUpdateSystem();
  const geoPosition = useGeoPosition();
  const setGeoPosition = useUpdateGeoPosition();

  useEffect(() => {
    // console.log('geoPosition in Mapbox', geoPosition);
  }, [geoPosition]);
  return (
    <View style={{ width: useWindowDimensions().width, height: 340, ustifyContent: 'center', alignItems: 'stretch' }}>
      {geoPosition == null ? (
        <View style={[mainStyle.indcontainer, { backgroundColor: '#828D9F' }]}>
          <View>
            <UIActivityIndicator animating={true} size={45} color={'#302369'} />
          </View>
        </View>
      ) : (
        <MapView style={[mainStyle.map, { flex: 1 }]} showsPointsOfInterest={true} showsMyLocationButton={true} showsCompass={true} loadingEnabled={true} rotateEnabled={true} zoomEnabled={true} region={geoPosition} showsUserLocation={true}>
          {(() => {
            if (state.currentShiftLive == true && state?.currentShift != null && typeof state.currentShift !== 'undefined') {
              let coordinates = JSON.parse(state?.currentShift.property.coordinates);
              if (typeof coordinates !== 'undefined' && coordinates != null && coordinates.length > 0) {
                let data = (_coordinates => {
                  return _coordinates.map(latlngArry => {
                    return latlngArry.map(xy => {
                      return { latitude: xy.x, longitude: xy.y, longitudeDelta: 0.1, latitudeDelta: 0.1 };
                    });
                  });
                })(coordinates);
                return data.map((coordinateItem, i) => {
                  return <MapView.Polygon key={i} coordinates={coordinateItem} strokeColor="#656565" strokeWidth={2} fillColor="#656565" />;
                });
              }
            }
          })()}
        </MapView>
      )}
    </View>
  );
};

export default MapBOX;
