/* eslint-disable no-shadow */
/* eslint-disable eqeqeq */
/* eslint-disable no-alert */
/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert, StyleSheet, Platform } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import CheckBox from '@react-native-community/checkbox';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/Foundation';
import useDate from '../hooks/useDate';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';
import { Picker } from 'native-base';
import ApiService from '../hooks/ApiService';
import moment from 'moment';
import KeyboardStickyView from 'rn-keyboard-sticky-view';

Icon.loadFont();

const HourlyRepots = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const [description, setDescription] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const [descriptionCharacterError, setDescriptionCharacterError] = useState('');
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');
  const [seletLocationValue, setSeletLocationValue] = useState('');
  const [addArray, setAddArray] = useState([]);
  const [location, setLocation] = useState([]);
  const [newLocation, setNewLocation] = useState('');
  const [buttonVisible, setButtonVisible] = useState('CLOCKIN');
  const { timeGo, timeCurrent, endHours, startHours, currentdate } = useDate();
  const [isLoadingss, setIsLoadingss] = useState(true);
  var allShift = state?.shifts;
  const clearState = () => {
    setDescription('');
    setSeletLocationValue('');
  };
  const submitReport = () => {
    if (description !== '' && description.length < 4500) {
      ApiService.post(
        'addreport',
        {
          employee_id: state?.userData?.id,
          report_type_id: 1,
          description: description,
          report_subtype_id: null,
          location: seletLocationValue,
          range: toggleCheckBox,
          slot: selectedValue,
        },
        state.access_token,
      )
        .then(resadd => {
          console.log('Data => ', resadd);
          if (resadd.data.status == true) {
            Alert.alert('Daily Activity Log', resadd.data.message, [
              {
                text: 'OK',
                onPress: () => navigation.navigate('Logs'),
              },
            ]);
            clearState();
            setIsLoadingss(false);
          } else {
            alert(resadd.data.message);
            clearState();
            setIsLoadingss(false);
          }
        })
        .catch(error => {
          console.error(error);
          setIsLoadingss(false);
        });
    }
    if (description !== '') {
      setDescriptionError('');
    } else {
      setDescriptionError('Field is requied*');
    }
    if (description.length < 4500) {
      setDescriptionCharacterError('');
    } else {
      setDescriptionCharacterError('Type summary (max 5000 characters)');
    }
  };

  useEffect(() => {
    if (state.currentShiftLive == false && state.currentShift == null) {
      setButtonVisible('CLOCKIN');
      console.log('clcocin');
    } else if (typeof state.currentShift !== 'undefined' && state.currentShift != null && state.currentShift.clockin !== null && state.currentShift.clockin.shiftaction === 'true') {
      setButtonVisible('CLOCKOUT');
      console.log('clcoc');
    } else {
      setButtonVisible('CLOCKIN');
      console.log('clcoc111');
    }
  }, [state.currentShift, state.currentShiftLive]);

  /* ===================== Call Get Api ============*/

  function getTimeString(h) {
    var ampm = h >= 12 ? 'PM' : 'AM';
    var m = h < 10 ? '00' : '00';
    h = h % 12;
    h = h ? h : 12;
    var strTime = h + 1 + ':' + m + ' ' + ampm;
    var enTime = Number(h) + ':00' + ampm;
    return enTime + ' - ' + strTime;
  }

  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  useEffect(() => {
    function getShiftTime() {
      var tos = [];
      var d = new Date();
      var a = startHours;
      var en = d.getHours();
      let curentT = moment().format('HH:mm:ss');
      for (let x in allShift) {
        if (curentT >= allShift[x].start && curentT <= allShift[x].end) {
          let bb = allShift[x].start;
          let ddd = moment(allShift[x].end, 'h').hour();
          var b = moment(bb, 'h').hour();
          for (let i = b; i < ddd + 1; i++) {
            tos.push(getTimeString(i));
            setAddArray(tos);
          }
        }
      }
    }
    const getLocation = () => {
      fetch(environment.url + 'propertylocation/' + state?.userData?.id, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + state.access_token,
        },
      })
        .then(response => response.json())
        .then(locationData => {
          if (locationData.status == true) {
            setLocation(locationData);
            setIsLoadingss(false);
          } else {
            alert(locationData.message);
            setIsLoadingss(false);
          }
        })
        .catch(error => {
          console.error(error);
          setIsLoadingss(false);
        });
    };

    // const getAllIncedent = () => {
    //   fetch(environment.url + 'incidentreport/' + state.userData.id, {
    //     method: 'GET',
    //     headers: {
    //       Accept: 'application/json',
    //       'Content-Type': 'application/json',
    //       Authorization: 'Bearer ' + state.access_token,
    //     },
    //   }).then(response => response.json())
    //     .then(incident => {
    //       if (incident.status == true) {
    //         setIncedentList(incident.data);
    //         setIsLoadingss(false);
    //       } else {
    //         setIncidentR(incident.message);
    //         setIsLoadingss(false);
    //       }
    //     })
    //     .catch(error => {
    //       console.error(error);
    //       setIsLoadingss(false);
    //     });
    // };

    // function logList() {
    //   fetch(environment.url + 'hourlyreport/' + state?.userData?.id, {
    //     method: 'GET',
    //     headers: {
    //       Accept: 'application/json',
    //       'Content-Type': 'application/json',
    //       Authorization: 'Bearer ' + state.access_token,
    //     },
    //   }).then(response => response.json()).then(loglists => {
    //     if (loglists.status == true) {
    //       setLoglist(loglists.data);
    //       setIsLoadingss(false);
    //     } else {
    //       setRecords(loglists.message);
    //       setIsLoadingss(false);
    //     }
    //   })
    //     .catch(error => {
    //       console.error(error);
    //       setIsLoadingss(false);
    //     });
    // }
    if (typeof userData !== 'undefined' || state.userData != null) {
      if (counter.count < 1) {
        getShiftTime();
        // getAllIncedent();
        getLocation();
        // logList();
        setCount({ count: 1 });
      }
    }
  }, [allShift, counter.count, currentdate, endHours, startHours, state.access_token, state.userData]);

  /* ===================== End Get Api =============*/

  const mainContent = () => (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container} behavior="padding">
        {isLoadingss ? (
          <View style={mainStyle.indcontainer}>
            <OrientationLoadingOverlay visible={true} color="#fff" message="Loading..." indicatorSize="large" messageFontSize={18}>
              <View>
                <UIActivityIndicator animating={true} size={45} color={'#fff'} />
              </View>
            </OrientationLoadingOverlay>
          </View>
        ) : null}
        <View style={mainStyle.setText}>
          {/* {Object.keys(loglist).map((ee, i) => {
            let fromat_tt = moment(ee, 'hh:mm A').format('hh:mm A')
            console.log(fromat_tt, "eeee", ee)
            return (
              <View key={i}>
                <Text
                  style={[
                    mainStyle.timeSt,
                    {
                      marginBottom: 0,
                      marginTop: 10,
                    },
                  ]}>
                  {ee}
                </Text>
                {loglist[ee].map((dd, index) => {
                  let fff = moment(dd?.time, 'hh:mm A').format('hh:mm A');
                  return (
                    <View key={index}>
                      <View style={[mainStyle.card3, { marginTop: 0, marginBottom: 10 }]}>
                        <View style={{ flex: 1, paddingVertical: 10 }}>
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                            }}>
                            <Text style={mainStyle.mothText}> {fff}</Text>
                            <View style={{ flexDirection: 'row' }}>
                              <Icon name="pencil" color="#827AA5" size={13} />
                              <Text
                                style={[
                                  mainStyle.mothText,
                                  { color: '#827AA5' },
                                ]}>
                                Edit
                              </Text>
                            </View>
                          </View>
                          <Text
                            style={[
                              mainStyle.mothText,
                              {
                                color: '#8B8B8B',
                              },
                            ]}>
                            {' '}
                            Name: {dd?.employee?.firstname}{' '}
                            {dd?.employee?.lastname}
                          </Text>
                          <Text
                            style={[
                              mainStyle.mothText,
                              {
                                color: '#8B8B8B',
                                paddingHorizontal: 4
                              },
                            ]}>
                            Location: {dd?.property?.address}
                          </Text>
                          <Text
                            style={[
                              mainStyle.mothText,
                              {
                                color: '#515C6F',
                                marginTop: 10,
                                paddingHorizontal: 4
                              },
                            ]}>
                            {dd?.description}
                          </Text>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            );
          })} */}
          {/* {incedentList.length ? (
            <View>
              <Text
                style={[
                  mainStyle.timeSt,
                  {
                    marginBottom: 0,
                    marginTop: 10,
                  },
                ]}>
                {' '}
                Incident Report
              </Text>
              {incedentList?.map((inlist, i) => {
                let iiii = moment(inlist?.time, 'hh:mm A').format('hh:mm A');
                return (
                  <View
                    key={i}
                    style={[mainStyle.card3, { marginTop: 0, marginBottom: 10 }]}>
                    <View style={{ flex: 1, paddingVertical: 10 }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}>
                        <Text style={mainStyle.mothText}>{iiii}</Text>
                      </View>
                      <Text
                        style={[
                          mainStyle.mothText,
                          {
                            color: '#8B8B8B',
                          },
                        ]}>
                        Name: {inlist?.employee?.firstname}{' '}
                        {inlist?.employee?.lastname}
                      </Text>
                      <Text
                        style={[
                          mainStyle.mothText,
                          {
                            color: '#8B8B8B',
                          },
                        ]}>
                        Report Name : {inlist?.report?.report_name}
                      </Text>
                      <Text
                        style={[
                          mainStyle.mothText,
                          {
                            color: '#8B8B8B',
                          },
                        ]}>
                        Location: {inlist?.location}
                      </Text>
                      <Text
                        style={[
                          mainStyle.mothText,
                          {
                            color: '#515C6F',
                            marginTop: 10,
                          },
                        ]}>
                        {inlist?.description}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : null} */}
          {/* {records ? (
            <View style={{ alignItems: 'center', padding: 15 }}>
              <Text>{records}</Text>
            </View>
          ) : null} */}
          {/* {incidentR ? (
            <View style={{ alignItems: 'center', padding: 10 }}>
              <Text>{incidentR}</Text>
            </View>
          ) : null} */}
          {state?.shift?.record?.status != false ? (
            <View style={[mainStyle.card3, { marginTop: 40, borderWidth: 0 }]}>
              <View style={{ flex: 1, paddingVertical: 10 }}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text style={[mainStyle.mothText, { marginBottom: 5 }]}>
                    {timeCurrent} - {timeGo}
                  </Text>
                  <View style={{ flexDirection: 'row' }}>
                    <CheckBox disabled={false} tintColors={{ true: '#302369' }} value={toggleCheckBox} onValueChange={newValue => setToggleCheckBox(newValue)} />
                    <Text
                      style={{
                        color: '#302369',
                        marginTop: 5,
                        marginLeft: 5,
                      }}
                    >
                      Late submission
                    </Text>
                  </View>
                </View>
                {toggleCheckBox == true ? (
                  <View>
                    <Text style={mainStyle.timeFont}>Time</Text>
                    {Platform.OS === 'ios' ? (
                      <View style={customPickerStyles.inputAndroid}>
                        <RNPickerSelect
                          style={{ paddingLeft: 15 }}
                          onValueChange={itemValue => setSelectedValue(itemValue)}
                          items={addArray.map((el, i) => {
                            return { label: el, value: el };
                          })}
                        />
                      </View>
                    ) : null}
                    {Platform.OS === 'android' ? (
                      <View style={mainStyle.dropStyle}>
                        <Picker selectedValue={selectedValue} onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}>
                          {addArray.map(function (el, i) {
                            return <Picker.Item key={i} label={el} value={el} />;
                          })}
                        </Picker>
                      </View>
                    ) : null}
                  </View>
                ) : null}
                {location?.status === true ? (
                  <View>
                    <Text style={mainStyle.timeFont}>Location</Text>
                    {Platform.OS === 'ios' ? (
                      <View style={customPickerStyles.inputAndroid}>
                        <RNPickerSelect onValueChange={value => setNewLocation(value)} items={[{ label: location?.property?.address.substr(0, 30) + '...', value: location?.property?.address }]} />
                      </View>
                    ) : null}
                    {Platform.OS === 'android' ? (
                      <View style={mainStyle.dropStyle}>
                        <Picker selectedValue={seletLocationValue} onValueChange={(locationValue, itemIndex) => setSeletLocationValue(locationValue)}>
                          <Picker.Item label={location?.property?.address} value={location?.property?.address} />
                        </Picker>
                      </View>
                    ) : null}
                  </View>
                ) : null}
                <Text style={mainStyle.timeFont}>Tour Summary</Text>
                <TextInput placeholder="Type summary here(max 5000 characters)" multiline={true} numberOfLines={5} maxLength={5000} style={mainStyle.inptText} value={description} onChangeText={description => setDescription(description)} onChange={() => setDescriptionError()} />
                {descriptionError ? (
                  <View style={{ marginTop: 3 }}>
                    <Text style={{ color: 'red' }}>{descriptionError}</Text>
                  </View>
                ) : null}
                {descriptionCharacterError ? (
                  <View style={{ marginTop: 3 }}>
                    <Text style={{ color: 'red' }}>{descriptionCharacterError}</Text>
                  </View>
                ) : null}
                <View style={{ marginTop: 7 }}>
                  {buttonVisible !== 'CLOCKOUT' ? (
                    <TouchableOpacity disabled={true} style={[mainStyle.confirmButton, { backgroundColor: '#333333' }]} onPress={submitReport}>
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: '700',
                          color: '#ada8a8',
                        }}
                      >
                        Submit Report
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity style={mainStyle.confirmButton} onPress={submitReport}>
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: '700',
                          color: 'white',
                        }}
                      >
                        Submit Report
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          ) : (
            <View style={{ padding: 15, alignItems: 'center' }}>
              <Text>{state?.shift?.record?.message}</Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );

  return (
    // Platform.OS == 'ios' ? (
    //   <KeyboardStickyView style={customPickerStyles.keyboardView}>
    //     {mainContent()}
    //   </KeyboardStickyView>
    // ) : (
    mainContent()
    // )
  );
};
export default HourlyRepots;

const customPickerStyles = StyleSheet.create({
  inputAndroid: {
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
    marginVertical: 10,
    color: 'black',
    padding: 12,
  },
  keyboardView: {},
});
