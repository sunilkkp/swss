/* eslint-disable no-shadow */
/* eslint-disable no-alert */
/* eslint-disable no-unused-vars */
/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import { LocationService } from './LocationService';
import ApiService from '../hooks/ApiService';
import moment from 'moment';
import environment from '../environment';
import Loader from '../components/Loader';
import { useStore, useUpdateStore } from '../services/Store';
import { useSystem, useUpdateSystem } from '../services/System';
import OneSignal from 'react-native-onesignal';
import { useGeoPosition, useUpdateGeoPosition } from '../services/GeoPosition';
import { Platform } from 'react-native';

var myGeoLoc = null;

export default function ClockInOut(props) {
  const state = useStore();
  const setState = useUpdateStore();
  const system = useSystem();
  const setSystem = useUpdateSystem();
  const geoPosition = useGeoPosition();
  const setGeoPosition = useUpdateGeoPosition();
  const [isActionSheetEnable, setIsActionSheetEnable] = useState(false);
  const [ActionSheetContent, setActionSheetContent] = useState('');
  let geoTimer = null;

  const updateCurrentPosition = currentPoistion => {
    myGeoLoc = currentPoistion;
    setGeoPosition(currentPoistion);
  };
  const locationContains = ($point, $polygon) => {
    if ($polygon[0] !== $polygon[$polygon.length - 1]) {
      $polygon[$polygon.length] = $polygon[0];
      let j = 0;
      let oddNodes = false;
      if ($polygon.length > 0) {
        let x = $point[1];
        let y = $point[0];
        let n = $polygon.length;
        for (let i = 0; i < n; i++) {
          j++;
          if (j == n) {
            j = 0;
          }
          if (($polygon[i][0] < y && $polygon[j][0] >= y) || ($polygon[j][0] < y && $polygon[i][0] >= y)) {
            if ($polygon[i][1] + ((y - $polygon[i][0]) / ($polygon[j][0] - $polygon[i][0])) * ($polygon[j][1] - $polygon[i][1]) < x) {
              oddNodes = !oddNodes;
            }
          }
        }
        return oddNodes;
      }
    }

    return false;
  };

  const detectOut = () => {
    ApiService.post('detectout', { employee_id: state?.userData.id }, state.access_token)
      .then(outData => {
        console.log('outData =>', outData);
        state.preLocationDetact = !state.preLocationDetact;
        setState({ ...state });
      })
      .catch(error => {
        console.error(error);
      });
  };

  const detectIn = () => {
    console.log('detect In');
    ApiService.post('detectin', { employee_id: state?.userData.id }, state.access_token)
      .then(inData => {
        state.preLocationDetact = !state.preLocationDetact;
        setState({ ...state });
      })
      .catch(error => {
        console.error(error);
      });
  };

  useEffect(() => {
    // console.log('geoPosition in Clockin Out', geoPosition);
  }, [geoPosition]);

  const isUserInsideProperty = () => {
    let polygon = [];
    let polArry = [];
    let pointPolygon = JSON.parse(state?.currentShift.property.coordinates);
    if (pointPolygon !== false) {
      pointPolygon.forEach(obj => {
        polygon.push(Object.values(obj));
        obj.forEach(value => {
          polArry.push(Object.values(value));
        });
      });
    }

    // console.log('locationContainsResponse', myGeoLoc);
    if (myGeoLoc == null) {
      return false;
    }

    let currentPOS = Object.values([myGeoLoc.latitude, myGeoLoc.longitude]);
    if (polArry.length > 0 && currentPOS.length > 0) {
      let locationContainsResponse = locationContains(currentPOS, polArry);
      return locationContainsResponse;
    }
    return false;
  };

  const startDetectInOut = () => {
    if (state.currentShiftLive === true) {
      let currentLoc = isUserInsideProperty();
      if (currentLoc !== state.preLocationDetact) {
        if (currentLoc) {
          detectIn();
        } else {
          detectOut();
        }
      }
    }
  };

  const getCurrentShift = () => {
    let currentShift = false;
    var newShift = state?.shifts;
    newShift?.forEach((shiftActive, i) => {
      var curt_time = moment().format('HH:mm:ss');
      if (shiftActive?.clockin?.shiftaction == 'true') {
        currentShift = shiftActive;
      }
      if (curt_time >= shiftActive?.start && curt_time <= shiftActive?.end) {
        currentShift = shiftActive;
      }
    });

    if (currentShift === false) {
      state.currentShiftLive = false;
      state.currentShift = null;
    } else {
      state.currentShiftLive = true;
      state.currentShift = currentShift;
    }
    setState({ ...state });

    return currentShift;
  };

  const currentShiftActive = () => {
    let currentShift = getCurrentShift();
    if (currentShift !== false) {
      // syncCurrentShift();
    }
  };

  const watchLoc = () => {
    LocationService.watchPosition()
      .then(res => {
        if (system.isCounterEnable == false) {
          return;
        }
        if (ActionSheetContent === 'GPSENABLE') {
          system.loading = false;
          setSystem({ ...system });
        }
        if (res === false) {
          // setActionSheetContent('GPSENABLE');
          // setIsActionSheetEnable(true);
          // clearInterval(geoTimer);
        } else {
          if (ActionSheetContent == 'GPSENABLE' || ActionSheetContent == '') {
            setIsActionSheetEnable(false);
          }
          updateCurrentPosition(res);
          startDetectInOut();
        }
      })
      .catch(e => {
        console.log('LocationService', e);
        if (ActionSheetContent == 'GPSENABLE' || ActionSheetContent == '') {
          system.loading = false;
          setSystem({ ...system });
        }
        setActionSheetContent('GPSENABLE');
        setIsActionSheetEnable(true);
        clearInterval(geoTimer);
      });
  };

  const enableGPS = () => {
    geoTimer = setInterval(() => {
      // console.log('enableGPS');
      // initOneSignal();
      if (system.isCounterEnable == false) {
        return;
      }
      if (ActionSheetContent == 'GPSENABLE') {
        setIsActionSheetEnable(false);
        system.loading = true;
        setSystem({ ...system });
      }

      watchLoc();
    }, 10000);

    return geoTimer;
  };

  // start Watch Geo
  useEffect(() => {
    return () => {
      if (geoTimer != null) {
        clearInterval(geoTimer);
        geoTimer = null;
      }
    };
  }, []);

  const apiDataGet = () => {
    try {
      system.loading = true;
      setSystem({ ...system });
      ApiService.post('user-shift', { employee_id: state?.userData.id }, state.access_token)
        .then(responseJson => {
          system.loading = false;
          setSystem({ ...system });
          if (responseJson.data.status === true) {
            state.shifts = responseJson.data.data;
            setIsActionSheetEnable(false);
            setActionSheetContent('');
          } else {
            setActionSheetContent('SHIFTDATA');
            setIsActionSheetEnable(true);
          }
          setState({ ...state });
          currentShiftActive();
        })
        .catch(error => {
          console.log(error);
          system.loading = false;
          setSystem({ ...system });
          setActionSheetContent('SHIFTDATA');
          setIsActionSheetEnable(true);
        });
    } catch (e) {
      console.log(e);
    }
  };

  const getOneSignalID = () => {
    OneSignal.getDeviceState().then(state => {
      if (typeof state.userId != 'undefined' && state.userId != null) {
        var userId = state.userId;
        playerIdUpdate(userId);
      } else {
        getOneSignalID();
      }
    });
  };

  const initOneSignal = () => {
    try {
      OneSignal.setAppId('04ad3658-d35a-4910-bdd0-2d53a56207e2', {
        kOSSettingsKeyAutoPrompt: false,
        kOSSettingsKeyInAppLaunchURL: false,
        kOSSettingsKeyInFocusDisplayOption: 2,
      });

      OneSignal.setNotificationWillShowInForegroundHandler(notificationReceivedEvent => {
        try {
          if (notificationReceivedEvent) {
            apiDataGet();
          } else {
            console.log('Something went worng');
          }
        } catch (e) {
          console.log(e);
        }
      });

      getOneSignalID();
    } catch (error) {
      console.log(error);
    }
  };

  const playerIdUpdate = palyerIds => {
    try {
      ApiService.post(
        'playerid',
        {
          employee_id: state?.userData.id,
          player_id: palyerIds,
        },
        state.access_token,
      )
        .then(palyer => {
          console.log('palyer => ', palyer);
        })
        .catch(error => {
          console.error(error);
          alert('Something went wrong');
        });
    } catch (e) {
      console.log('error => ', e);
    }
  };

  useEffect(() => {
    watchLoc();
    apiDataGet();
    initOneSignal();
    if (geoTimer == null) {
      enableGPS();
    }

    return () => {
      clearInterval(geoTimer);
    };
  }, []);

  useEffect(() => {
    if (system.callApiDataGet == true) {
      apiDataGet();
      system.callApiDataGet = false;
      setSystem({ ...state });
    }
  }, [system.callApiDataGet]);

  return (
    <>
      {/* {isActionSheetEnable && <CustomActionSheet content={ActionSheetContent} action={{ apiDataGet, enableGPS }} />} */}
      {system.loading && <Loader />}
      {props.children}
    </>
  );
}
