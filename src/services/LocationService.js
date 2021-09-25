import { PermissionsAndroid } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { Dimensions, Platform } from 'react-native';

export const LocationService = {
  watchId: '',
  currentPositon: null,
  status: '',
  // Check if application having GPS access permission
  requestGPSPermission: function () {
    // 'granted' | 'denied' | 'never_ask_again';
    if (Platform.OS === 'android') {
      return PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION, {
        title: 'Location Permission',
        message: 'This App needs access to your location ' + 'so we can know where you are.',
      });
    }

    return Promise.resolve('granted');
  },

  watchPosition: async () => {
    return new Promise((resolve, reject) => {
      try {
        LocationService.requestGPSPermission().then(status => {
          if (status === 'granted') {
            Geolocation.getCurrentPosition(
              position => {
                LocationService.currentPositon = {
                  latitude: position.coords.latitude,
                  longitude: position.coords.longitude,
                  latitudeDelta: 0.0122,
                  longitudeDelta: (Dimensions.get('window').width / Dimensions.get('window').height) * 0.0122,
                };
                resolve(LocationService.currentPositon);
              },
              error => {
                resolve(false);
                console.log(error);
              },
              {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 10000,
              },
            );
          } else {
            console.log('request => ', status);
            LocationService.status = status;
            reject(status);
          }
        });
      } catch (err) {
        LocationService.status = 'error';
        reject(err);
      }
    });
  },

  clearWatch: function () {
    if (LocationService.watchId != null) {
      Geolocation.clearWatch({ id: LocationService.watchId });
    }
  },
};
