// /* eslint-disable react-hooks/exhaustive-deps */
// /* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
/* eslint-disable eqeqeq */
/* eslint-disable no-alert */
/* eslint-disable react-native/no-inline-styles */
import { View, Text, ScrollView, Image, TouchableOpacity, Platform, StyleSheet, AppState } from 'react-native';
import { DotIndicator, SkypeIndicator } from 'react-native-indicators';
import React, { useState, useEffect, useRef } from 'react';
import moment from 'moment';
import { Body, Card, Button, Item, Form } from 'native-base';
import { mainStyle } from '../style/styleSheet';
import { homeStyle } from '../style/homeStyle';
import OneSignal from 'react-native-onesignal';
import ApiService from '../hooks/ApiService';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';
import MapBOX from './MapBOX';
import locationContains from '../helpers/locationContains';
import RNPickerSelect from 'react-native-picker-select';
import environment from '../environment';
import { Picker } from '@react-native-picker/picker';
import { useStore, useUpdateStore } from '../services/Store';
import { useSystem, useUpdateSystem } from '../services/System';
import { useGeoPosition, useUpdateGeoPosition } from '../services/GeoPosition';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Modal from 'react-native-modal';
import LocationRander from './LocationRander';

const ClockIn = props => {
  const state = useStore();
  const setState = useUpdateStore();
  const system = useSystem();
  const setSystem = useUpdateSystem();
  const geoPosition = useGeoPosition();
  const setGeoPosition = useUpdateGeoPosition();
  const [isLoadingBtn] = useState(false);
  const [islLoadBtn, setIsLoadBtn] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [voilationAction, setVoilationAction] = useState(false);
  const [selectedValue, setSelectedValue] = useState('1');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingClose, setIsLoadingClose] = useState(false);
  const [travalProperty, setTravalProperty] = useState([]);
  const [voilationLocation, setVoilationLocation] = useState(true);
  const [breakModal, setBreakModal] = useState(false);
  const [playerData, setPlayerData] = useState({});
  const [interVelTimer, setInterVelTimer] = useState(1800);
  const [buttonVisible, setButtonVisible] = useState('CLOCKIN'); // CLOCKOUT | CLOCKIN
  const appState = useRef(AppState.currentState);

  const gotoCheckWorkSchedule = () => {
    props.navigation.navigate('Schedules');
  };
  const gotoReports = () => {
    props.navigation.navigate('Reports');
  };
  const openModal = () => {
    setIsModalVisible(true);
  };
  const cancelModel = () => {
    setIsModalVisible(false);
  };
  // const breakTimeOn = () => {
  //   setBreakModal(true);
  // };
  const submitOnBreak = () => {
    setIsLoading(true);
    ApiService.post(
      'onbreak',
      {
        employee_id: state.userData.id,
      },
      state.access_token,
    )
      .then(res => {
        console.log('res => ', res);
        if (res.data.status === true) {
          state.shifts = res.data.data;
          setState({ ...state });
          alert(res.data.message);
          setIsLoading(false);
          try {
            AsyncStorage.setItem('breakStatus', JSON.stringify(res.data.status));
          } catch (e) {
            console.log(e);
          }
        } else {
          alert(res.data.message);
          var err = res.data.message;
          setIsLoading(false);
        }
      })
      .catch(error => {
        console.error(error);
        setIsLoading(false);
      });
  };

  // const breakTimeDone = () => {
  //   ApiService.post(
  //     'onbreak',
  //     {
  //       employee_id: state.userData.id,
  //     },
  //     state.access_token,
  //   )
  //     .then(res => {
  //       console.log('res => ', res);
  //       try {
  //         if (res.data.status === true) {
  //           setBreakModal(false);
  //           setVoilationLocation(false);
  //           alert(res.data.message);
  //         } else {
  //           alert(res.data.message);
  //           var err = res.data.message;
  //         }
  //       } catch (e) {
  //         alert(e);
  //         console.log(e);
  //       }
  //     })
  //     .catch(error => {
  //       console.error(error);
  //     });
  // };

  const onTravelSubmit = () => {
    try {
      ApiService.post(
        'ontravel',
        {
          employee_id: state.userData.id,
          shift_id: selectedValue,
        },
        state.access_token,
      )
        .then(res => {
          console.log('res => ', res);
          if (res.data.status === true) {
            state.shifts = res.data.data;
            let newShift = state?.shifts;
            let currentShift = false;
            newShift?.forEach((shiftActive, i) => {
              var curt_time = moment().format('HH:mm:ss');
              if (shiftActive?.clockin?.shiftaction == 'true') {
                currentShift = shiftActive;
                return;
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
            alert(res.data.message);
            cancelModel();
          } else {
            alert(res.data.message);
            var err = res.data.message;
          }
        })
        .catch(error => {
          console.error(error);
        });
    } catch (e) {
      alert(e);
      console.log(e);
    }
  };

  const cancelVoilation = () => {
    setIsLoadingClose(true);
    ApiService.post(
      'cancelrequest',
      {
        employee_id: state.userData.id,
      },
      state.access_token,
    )
      .then(res => {
        console.log('res => ', res);
        if (res.data.status === true) {
          state.shifts = res.data.data;
          console.log('cancel => ', res.data.message);
          alert(res.data.message);
          setState({ ...state });
          setIsLoadingClose(false);
        } else {
          alert(res.data.message);
          var err = res.data.message;
          setIsLoadingClose(false);
        }
      })
      .catch(error => {
        console.error(error);
        setIsLoadingClose(false);
      });
  };
  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  const onClockIn = () => {
    if (state?.currentShift == null) {
      return alert('There is no current shift');
    }
    if (!isUserInsideProperty()) {
      return alert('Your are outside this property');
    }
    system.loading = true;
    system.isCounterEnable = false;
    setSystem({ ...system });
    ApiService.post(
      'clock-in',
      {
        employee_id: state?.userData.id,
      },
      state.access_token,
    )
      .then(response => {
        console.log('response', response);
        if (response.data.status === true) {
          console.log('clock in successfully');
          // state.currentShiftLive = false;
          // state.currentShift = null;
          // state.shifts = [];
          system.callApiDataGet = true;
        } else if (response.data.status === false) {
          alert(response.data.message);
          var err = response.data.message;
        } else {
          alert('Something went worng');
          var err = 'Something went worng';
        }
        system.loading = false;
        // setState({ ...state });
        // setSystem({ ...system });

        system.isCounterEnable = true;
        setSystem({ ...system });
      })
      .catch(error => {
        alert('Something went worng');
        console.error(error);
        system.loading = false;
        system.isCounterEnable = true;
        setSystem({ ...system });
      });
  };
  const onClockOut = () => {
    system.loading = true;
    system.isCounterEnable = false;
    setState({ ...state });
    ApiService.post(
      'clock-out',
      {
        employee_id: state?.userData.id,
      },
      state.access_token,
    )
      .then(response => {
        console.log('clock-out repsonse => ', response);
        if (response.data.status === true) {
          try {
            if (response?.data?.status === false) {
              alert(response?.data?.message);
              var err = response?.data?.message;
            } else {
              system.callApiDataGet = true;
            }
          } catch (e) {
            console.error('clock-out error', e);
          }
        } else {
          alert(response?.data?.message);
          var err = response?.data?.message;
        }
        system.loading = false;
        system.isCounterEnable = true;
        setSystem({ ...system });
      })
      .catch(error => {
        console.error(error);
        alert('Something went wrong');
        system.loading = false;
        system.isCounterEnable = true;
        setState({ ...state });
      });
  };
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

    var currentPOS = Object.values([geoPosition.latitude, geoPosition.longitude]);
    if (polArry.length > 0 && currentPOS.length > 0) {
      return locationContains(currentPOS, polArry);
    } else {
      return false;
    }
  };

  // const children = ({ remainingTime }) => {
  //   const seconds = remainingTime % 60;
  //   const minutes = Math.floor(remainingTime / 60);
  //   const getTime = `${minutes}:${seconds}`;
  //   try {
  //     AsyncStorage.setItem('timerStatus', JSON.stringify(remainingTime));
  //   } catch (e) {
  //     console.log(e);
  //   }
  //   return getTime;
  // };

  useEffect(() => {
    setTimeout(async () => {
      if (geoPosition !== null) {
        if (state.preLocationDetact == true) {
          // console.log('timer start');
        } else {
          let checkBreakStatus;
          checkBreakStatus = null;
          let timerStatus;
          var timeStart;
          try {
            timerStatus = await AsyncStorage.getItem('timerStatus');
            checkBreakStatus = AsyncStorage.getItem('breakStatus');
            timeStart = JSON.parse(timerStatus);
            if (timeStart) {
              setInterVelTimer(timeStart);
            }
            checkBreakStatus.then(res => {
              if (res == 'true') {
                setBreakModal(true);
              } else {
                // console.log('Break Status => ', checkBreakStatus);
              }
            });
          } catch (e) {
            console.log(e);
          }
        }
        setTimeout(() => {
          if (state.preLocationDetact == true) {
            AsyncStorage.removeItem('timerStatus');
            AsyncStorage.removeItem('breakStatus');
          } else {
            // console.log('not time out');
          }
        }, 20000);
      } else {
        // console.log('location not found');
      }
      // initOneSignal();
    }, 1000);
    if (state.currentShiftLive == false && state.currentShift == null) {
      setButtonVisible('CLOCKIN');
    } else if (typeof state.currentShift !== 'undefined' && state.currentShift != null && state.currentShift.clockin !== null && state.currentShift.clockin.shiftaction === 'true') {
      setButtonVisible('CLOCKOUT');
    } else {
      setButtonVisible('CLOCKIN');
    }
  }, [state.currentShift, state.currentShiftLive, geoPosition, state.preLocationDetact, buttonVisible]);

  // const getCurrentShiftDetect = () => {
  //   let currentShift = false;
  //   var newShift = state?.shifts;
  //   newShift?.forEach((shiftActive, i) => {
  //     var curt_time = moment().format('HH:mm:ss');
  //     if (shiftActive?.clockin?.shiftaction == 'true') {
  //       currentShift = shiftActive;
  //     }
  //     if (curt_time >= shiftActive?.start && curt_time <= shiftActive?.end) {
  //       currentShift = shiftActive;
  //     }
  //   });

  //   if (currentShift === false) {
  //     state.currentShiftLive = false;
  //     state.currentShift = null;
  //   } else {
  //     state.currentShiftLive = true;
  //     state.currentShift = currentShift;
  //   }
  //   setState({ ...state });

  //   return currentShift;
  // };

  // const currentShiftActive = () => {
  //   let currentShift = getCurrentShiftDetect();
  //   if (currentShift !== false) {
  //     // syncCurrentShift();
  //   }
  // };

  // const shiftDetect = () => {
  //   setSystem({ ...system });
  //   ApiService.post('user-shift', { employee_id: state?.userData.id }, state.access_token)
  //     .then(responseJson => {
  //       setSystem({ ...system });
  //       if (responseJson.data.status === true) {
  //         state.shifts = responseJson.data.data;
  //       } else {
  //         console.log('SHIFTDATA');
  //       }
  //       setState({ ...state });
  //       currentShiftActive();
  //     })
  //     .catch(error => {
  //       console.log(error);
  //       setSystem({ ...system });
  //     });
  // };

  // const initOneSignal = () => {
  //   try {
  //     OneSignal.setAppId('04ad3658-d35a-4910-bdd0-2d53a56207e2', {
  //       kOSSettingsKeyAutoPrompt: false,
  //       kOSSettingsKeyInAppLaunchURL: false,
  //       kOSSettingsKeyInFocusDisplayOption: 2,
  //     });
  //     OneSignal.getDeviceState().then(state => {
  //       if (state != 'undefined' || state != null) {
  //         var userId = state.userId;
  //         playerIdUpdate(userId);
  //       }
  //     });
  //     OneSignal.setNotificationWillShowInForegroundHandler(notificationReceivedEvent => {
  //       try {
  //         if (notificationReceivedEvent) {
  //           shiftDetect();
  //         } else {
  //           console.log('Something went worng');
  //         }
  //       } catch (e) {
  //         console.log(e);
  //       }
  //     });
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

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
    try {
      const travleProperty = () => {
        fetch(environment.url + 'travelproperty/' + state.userData.id, {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + state.access_token,
          },
        })
          .then(response => response.json())
          .then(data => {
            if (data.status === true) {
              setTravalProperty(data);
            } else {
              console.log(data.message);
              var err = data.message;
            }
          })
          .catch(error => {
            console.log('error => ', error);
          });
      };
      if (typeof userData !== 'undefined' || state.userData != null) {
        if (counter.count < 1) {
          travleProperty();
          setCount({ count: 1 });
        }
      }
      return () => {
        setTravalProperty({});
      };
    } catch (e) {
      console.log(e);
    }
  }, [counter.count, state.access_token, state.userData]);

  // view
  const shiftList = (shift, i) => {
    let startTime = moment(shift?.start, 'hh:mm A').format('hh:mm A');
    let endTime = moment(shift?.end, 'hh:mm A').format('hh:mm A');
    return (
      <View key={i}>
        <View style={{ marginTop: 5, marginBottom: 5 }}>
          <Text style={{ color: '#272727', fontSize: 10, textAlign: 'center' }}>Location: {shift?.property?.address}</Text>
        </View>
        <View>
          <Text style={{ color: '#767676', fontSize: 10, alignSelf: 'center' }}>
            {startTime} - {endTime}
          </Text>
        </View>
      </View>
    );
  };
  const todaySchedule = state.shifts?.map((shift, i) => {
    return shiftList(shift, i);
  });
  if (state.shifts != undefined) {
    todaySchedule;
  }

  const getCurrentShift = () => {
    let currentShift = false;
    var newShift = state?.shifts;
    newShift?.forEach((shiftActive, i) => {
      var curt_time = moment().format('HH:mm:ss');
      if (shiftActive?.clockin?.shiftaction == 'true') {
        currentShift = shiftActive;
      }
    });
    return currentShift;
  };

  const showVoilation = () => {
    try {
      let cshift = getCurrentShift();
      if (cshift == false) {
        return false;
      }
      if (state.preLocationDetact == false && buttonVisible == 'CLOCKOUT' && (cshift.logs[cshift.logs.length - 1].event_type == 'clockin' || cshift.logs[cshift.logs.length - 1].event_type == 'perimeterviolation')) {
        return true;
      }
      return false;
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container} behavior="padding">
        <Modal isVisible={isModalVisible} animationType="slide" swipeDirection="left">
          <View style={mainStyle.modelMain}>
            <View style={{ marginTop: 5 }}>
              <Text style={{ paddingLeft: 10, fontSize: 15, color: '#2A2A2A' }}>Select Location</Text>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: '#B1B1B1',
                  borderRadius: 25,
                  paddingLeft: 10,
                  marginTop: 5,
                }}
              >
                {Platform.OS === 'ios' ? (
                  <View style={{ paddingHorizontal: 20 }}>
                    <View style={styles.inputAndroid}>
                      <RNPickerSelect
                        onValueChange={itemValue => setSelectedValue(itemValue)}
                        items={travalProperty?.property?.map((travel, i) => {
                          return { label: travel?.property?.address, value: travel?.id };
                        })}
                      />
                    </View>
                  </View>
                ) : null}
                {Platform.OS === 'android' ? (
                  <Picker selectedValue={selectedValue} onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}>
                    {travalProperty?.property?.map((travel, i) => {
                      return <Picker.Item key={i} label={travel?.property?.address} value={travel?.id} />;
                    })}
                  </Picker>
                ) : null}
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 10, marginTop: 10 }}>
                <TouchableOpacity style={homeStyle.borderTravel} onPress={() => onTravelSubmit()}>
                  <Text style={{ color: '#fff' }}>Submit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[homeStyle.borderTravel, { marginLeft: 15, backgroundColor: 'red', borderColor: 'red' }]} onPress={cancelModel}>
                  <Text style={{ color: '#fff' }}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        {/* <Modal isVisible={breakModal} animationType="slide" swipeDirection="left">
          <View style={mainStyle.modelMain}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 18, color: '#302369', marginBottom: 10 }}>Your Break Time Start</Text>
              <CountdownCircleTimer
                isPlaying={isPlaying}
                duration={interVelTimer}
                size={130}
                colors={[
                  ['#004777', 0.4],
                  ['#F7B801', 0.4],
                  ['#A30000', 0.2],
                ]}
                onComplete={() => {
                  breakTimeDone();
                  AsyncStorage.removeItem('breakStatus');
                  AsyncStorage.removeItem('timerStatus');
                  console.log('complete');
                }}
              >
                {({ remainingTime }) => <Text style={{ fontSize: 20 }}>{children({ remainingTime })}</Text>}
              </CountdownCircleTimer>
            </View> */}
        {/* <View style={{ alignItems: 'center' }}>
              <Button style={[homeStyle.popBtn, { borderRadius: 10, paddingHorizontal: 40, alignSelf: 'center', marginTop: 15 }]} onPress={() => breakTimeDone()}>
                <Text style={homeStyle.clockTitle}>Done</Text>
              </Button>
            </View> */}
        {/* </View>
        </Modal> */}
        <MapBOX />
        <LocationRander />
        {showVoilation() && (
          <View style={homeStyle.cardCenter}>
            <Card style={{ width: 300, borderRadius: 10 }}>
              <Text style={homeStyle.warningText}>Warning</Text>
              <View style={{ padding: 10, paddingTop: 0 }}>
                <Text style={homeStyle.outSideText}>You are outside the perimeter.</Text>
              </View>
              <View style={homeStyle.popMail}>
                <Button style={homeStyle.popBtn} onPress={openModal}>
                  <Text style={homeStyle.clockTitle}>On Travel</Text>
                </Button>
                <Button style={homeStyle.popBtn} onPress={() => submitOnBreak()}>
                  {isLoading ? <SkypeIndicator style={[homeStyle.popBtn, { paddingHorizontal: 20 }]} size={25} animating={true} isLoading={isLoading} color={'#fff'} /> : <Text style={homeStyle.clockTitle}>On Break</Text>}
                </Button>
                <Button style={homeStyle.popBtn} onPress={() => cancelVoilation()}>
                  {isLoadingClose ? <SkypeIndicator style={[homeStyle.popBtn, { paddingHorizontal: 15 }]} size={25} animating={true} isLoading={isLoadingClose} color={'#fff'} /> : <Text style={homeStyle.clockTitle}>Close</Text>}
                </Button>
              </View>
            </Card>
          </View>
        )}
        <Body>
          {buttonVisible === 'CLOCKIN' ? (
            <TouchableOpacity onPress={onClockIn}>
              <Card style={homeStyle.clockCard}>
                <Image style={homeStyle.clockImg} source={require('../assets/1565226-200.png')} />
                {islLoadBtn ? <SkypeIndicator size={10} animating={true} isLoading={isLoadingBtn} color={'red'} /> : <Text style={homeStyle.clockTitle}>Clock in</Text>}
              </Card>
            </TouchableOpacity>
          ) : null}
          {buttonVisible === 'CLOCKOUT' ? (
            <TouchableOpacity onPress={onClockOut}>
              <Card style={state.preLocationDetact == false ? homeStyle.clockOutCard : homeStyle.clockOutCardGreen}>
                <Image style={homeStyle.clockImg} source={require('../assets/1565226-200.png')} />
                <Text style={homeStyle.clockTitle}>Clock Out</Text>
              </Card>
            </TouchableOpacity>
          ) : null}
          <Item style={{ borderBottomWidth: 2, width: 150 }}>
            <Text style={homeStyle.clockIn}>{moment().format('hh:mm A')}</Text>
          </Item>
          {true ? (
            <View>
              <View style={{ width: '65%', marginTop: 5, marginBottom: 5 }}>
                <Text style={[homeStyle.shiftText, { textAlign: 'center' }]}>Today’s Schedule</Text>
                {todaySchedule}
              </View>
            </View>
          ) : (
            <Text style={[homeStyle.shiftText, { textAlign: 'center' }]}>Today’s No Schedule</Text>
          )}
        </Body>

        <Form>
          <View>
            <Item style={mainStyle.clockBorder}>
              <Button block style={mainStyle.clockoutBtn} onPress={gotoReports}>
                <Text style={mainStyle.clockoutText}>Reports</Text>
              </Button>
            </Item>
            <Item style={mainStyle.clockBorder}>
              <Button block style={mainStyle.checkBtn} onPress={gotoCheckWorkSchedule}>
                {isLoadingBtn ? <DotIndicator size={8} animating={true} isLoading={isLoadingBtn} color={'#302369'} /> : <Text style={mainStyle.checkText}>Check Work Schedule</Text>}
              </Button>
            </Item>
          </View>
        </Form>
      </View>
    </ScrollView>
  );
};
export default ClockIn;
const styles = StyleSheet.create({
  inputAndroid: {
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
    marginVertical: 10,
    color: 'black',
    padding: 12,
  },
});
