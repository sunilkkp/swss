/* eslint-disable no-shadow */
/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable no-alert */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { View, Item, Button, Input, Form } from 'native-base';
import { ScrollView, Text, Alert, Platform, StyleSheet } from 'react-native';
import _ from 'lodash';
import { mainStyle } from '../style/styleSheet';
import RNPickerSelect from 'react-native-picker-select';
import { Calendar } from 'react-native-calendars';
import { homeStyle } from '../style/homeStyle';
import useDate from '../hooks/useDate';
import moment from 'moment';
import { SkypeIndicator } from 'react-native-indicators';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import CheckBox from '@react-native-community/checkbox';
import { Picker } from '@react-native-picker/picker';
import { useContext } from 'react';
import KeyboardStickyView from 'rn-keyboard-sticky-view';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';
import ApiService from '../hooks/ApiService';

var currentDate = moment().format('YYYY-MM-DD');
var startDate = moment().clone().startOf('month').format('YYYY-MM-DD');
var currentDay = moment().format('DD');
const testIDs = require('../testIDs');

const theme = {
  'stylesheet.calendar.header': {
    week: {
      marginTop: 5,
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: '#E9E9F0',
    },
    dayHeader: {
      margin: 9,
      padding: 3,
      width: 30,
      textAlign: 'center',
      fontSize: 10,
      color: '#A3A6B4',
      textTransform: 'uppercase',
    },
  },
  monthTextColor: '#302369',
  textDisabledColor: '#acafb7',
  arrowColor: '#E8E9EC',
  'stylesheet.calendar.main': {
    week: {
      marginTop: 2,
      flexDirection: 'row',
    },
  },
  'stylesheet.day.basic': {
    base: {
      width: 49,
      height: 45,
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
};
const DayTimeOff = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const { todayLogDate, time, currentdate, endHours, startHours } = useDate();
  const [selected, setSelected] = useState(`${todayLogDate}`);
  const [reason, setReason] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  const [reasonError, setReasonError] = useState('');
  const [location, setLocation] = useState({});
  const [todayShift, setTodayShift] = useState({});
  const [checkCurrentStatus, setCheckCurrentStatus] = useState();
  const [status, setStatus] = useState();
  const [hideStatus, setHideStatus] = useState(false);
  const [selectDay, setSelectDay] = useState(`${currentdate}`);
  const [ddy, setddy] = useState(`${currentdate}`);
  const [selectedModalValue, setSelectedModalValue] = useState('');
  const [selectedModalValue1, setSelectedModalValue1] = useState('');
  const [selectedModalValueError, setSelectedModalValueError] = useState('');
  const [selectedModalValue1Error, setSelectedModalValue1Error] = useState('');
  let passApi = JSON.stringify(ddy);
  const [addArray, setAddArray] = useState([]);
  const [selectDayError, setSelectDayError] = useState('');
  const [buttonVisible, setButtonVisible] = useState('CLOCKIN');
  const [allRange, setAllRange] = useState([]);
  const [markedDates, setMarkedDates] = useState('');
  const [markdates, setmarkdates] = useState({});
  const [dttt, setDttt] = useState({});
  const [rangList, setRangList] = useState([]);
  const clearState = () => {
    setReason('');
    setSelectedModalValue('');
    setSelectedModalValue1('');
  };

  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };
  useEffect(() => {
    function getShiftTime() {
      var tos = [];
      var a = startHours;
      var en = endHours;
      for (let i = a; i < en; i++) {
        tos.push(getTimeString(i));
        setAddArray(tos);
      }
    }
    const monthSchedule = () => {
      fetch(environment.url + 'monthschedule/' + state.userData.id, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + state.access_token,
        },
      })
        .then(response => response.json())
        .then(data => {
          if (data.status == true) {
            let dataTimeOff = data.send_timeoff;
            let schduleData = data.send_schedule;
            setLocation(dataTimeOff);
            for (let x in dataTimeOff) {
              if (currentdate == x) {
                let checkValue = dataTimeOff[x].status;
                setCheckCurrentStatus(checkValue);
              }
            }
            setTodayShift(schduleData);
          } else {
            console.log(data.message);
          }
        })
        .catch(error => {
          console.log(error);
        });
    };
    if (typeof userData !== 'undefined' || state.userData != null) {
      if (counter.count < 1) {
        loaderDD();
        getShiftTime();
        monthSchedule();
        setCount({ count: 1 });
      }
    }
    return;
  }, [state.userData, counter.count, startHours, endHours, state.access_token, currentdate]);

  function ddPiker(markedPiker) {
    var mm = [];
    let hh = [];
    let nnn = [];
    for (let n in markedPiker) {
      mm[n] = n;
      hh.push(mm[n]);
      setddy(hh);
      var setddd = moment(n);
      let chkDay = setddd.format('MMMM D, YYYY');
      nnn.push(chkDay);
    }
    setSelected(nnn.join(', '));
  }

  const getDateRange = (start_range, end_range) => {
    var rangeVal = [];
    let range_s = new Date(start_range);
    let range_e = new Date(end_range);
    for (let dt = range_s; dt <= range_e; dt.setDate(dt.getDate() + 1)) {
      var rr_val = moment(dt).format('YYYY-MM-DD');
      rangeVal.push(rr_val);
    }
    return rangeVal;
  };
  function selectRange(day) {
    let range_day = [day.dateString];
    console.log('Top All => ', allRange);
    if (allRange.length == 0) {
      setAllRange(range_day);
      getRange(range_day);
    } else if (allRange.length > 1) {
      setAllRange(range_day);
      getRange(range_day);
    } else {
      let startDate = allRange[0];
      console.log('startDate => ', startDate);
      let endDate = day.dateString;
      let datesRange = getDateRange(startDate, endDate);
      setAllRange(datesRange);
      getRange(datesRange);
      console.log('datesRange => ', datesRange);
    }
  }
  var marked = true;
  const onDayPress = day => {
    var sss = day.dateString;
    console.log('sss => ', allRange);
    //
    selectRange(day);
    //
    setSelectDay(sss);
    const _selectedDay = day.dateString;
    if (markedDates[_selectedDay]) {
      marked = !markedDates[_selectedDay].selected;
    }
    const updatedMarkedDates = {
      ...markedDates,
      ...{ [_selectedDay]: { selected: marked } },
    };
    setMarkedDates(updatedMarkedDates);
    ddPiker(updatedMarkedDates);
    setDayys(updatedMarkedDates);
    if (marked == false) {
      var ssss = removeEventListener(updatedMarkedDates, _selectedDay);
      setDayys(ssss);
    }
    for (let z in location) {
      if (sss == z) {
        let checkStatus = location[z].status;
        setStatus(checkStatus);
        setHideStatus(true);
      }
    }
  };
  function removeEventListener(e, selectDate) {
    delete e[selectDate];
    return e;
  }

  const reasonSubmit = () => {
    setIsLoading(true);
    if (reason !== '') {
      ApiService.post(
        'timeoff',
        {
          employee_id: state.userData.id,
          description: reason,
          whole_day: toggleCheckBox,
          from_time: selectedModalValue,
          to_time: selectedModalValue1,
          time_off: passApi,
        },
        state.access_token,
      )
        .then(reponse => {
          console.log(reponse, ':reponsereponsereponse');
          if (reponse.data.status == true) {
            setIsLoading(false);
            Alert.alert('Time off schedule', reponse.data.message, [
              {
                text: 'OK',
                onPress: () => navigation.navigate('OffSchdule'),
              },
            ]);
            clearState();
          } else if (reponse.data.error) {
            alert('Select at least one date');
            setIsLoading(false);
          } else {
            alert(reponse.data.message);
            setIsLoading(false);
            clearState();
          }
        })
        .catch(error => {
          console.log(error);
          setIsLoading(false);
        });
    }
    if (reason != '') {
      setReasonError('');
    } else {
      setReasonError('Select reason of leave');
    }
    if (selectDay != '') {
      setSelectDayError('');
    } else {
      setSelectDayError('Select leave of day');
      alert(selectDayError);
    }
    if (selectedModalValue != '') {
      setSelectedModalValueError('');
    } else {
      setSelectedModalValueError('Select from time');
    }
    if (selectedModalValue1 != '') {
      setSelectedModalValue1Error('');
    } else {
      setSelectedModalValue1Error('Select to time');
    }

    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  var aa = [];
  const [isLoadingss, setIsLoadingss] = useState(true);
  const loaderDD = () => {
    setTimeout(() => {
      setIsLoadingss(false);
    }, 3000);
  };
  for (var i = 0; i < currentDay - 1; i++) {
    aa.push(i);
  }

  function getRange(all) {
    var ran = [];
    for (let r in all) {
      var tt = all[r];
      markdates[tt] = {
        selected: true,
        customStyles: {
          container: {
            backgroundColor: '#302369',
            borderRadius: 0,
          },
          text: {
            color: '#fff',
          },
        },
      };
      ran[tt] = markdates[tt];
    }
    setRangList(ran);
  }

  function setDayys(multipleDays) {
    var rr = [];
    const yy = [];
    for (let dd in multipleDays) {
      markdates[dd] = {
        selected: true,
        customStyles: {
          container: {
            backgroundColor: '#302369',
            borderRadius: 0,
          },
          text: {
            color: '#fff',
          },
        },
      };
      rr[dd] = markdates[dd];
    }
    setDttt(rr);
  }

  function getTimeString(h) {
    var ampm = h >= 12 ? 'PM' : 'AM';
    var m = h < 10 ? '00' : '00';
    h = h % 12;
    h = h ? h : 12;
    var strTime = h + ':' + m + ' ' + ampm;
    return strTime;
  }

  const getDisabledDates = (startDate, endDate, daysToDisable) => {
    const disabledDates = {};
    const start = moment(startDate);
    const end = moment(endDate);
    for (let m = moment(start); m.diff(end, 'days') <= -1; m.add(1, 'days')) {
      if (_.includes(daysToDisable, m.weekday())) {
        disabledDates[m.format('YYYY-MM-DD')] = { disabled: true };
      }
    }
    return disabledDates;
  };

  useEffect(() => {
    if (state.currentShiftLive == false && state.currentShift == null) {
      setButtonVisible('CLOCKIN');
    } else if (typeof state.currentShift !== 'undefined' && state.currentShift != null && state.currentShift.clockin !== null && state.currentShift.clockin.shiftaction === 'true') {
      setButtonVisible('CLOCKOUT');
    } else {
      setButtonVisible('CLOCKIN');
    }
  }, [state.currentShift, state.currentShiftLive]);

  const mainContent = () => (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View>
        {isLoadingss ? (
          <View style={mainStyle.indcontainer}>
            <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
              <View>
                <UIActivityIndicator animating={true} size={45} color={'#302369'} />
              </View>
            </OrientationLoadingOverlay>
          </View>
        ) : null}
        <View>
          <Calendar
            testID={testIDs.calendars.FIRST}
            current={currentdate}
            onDayPress={onDayPress}
            theme={theme}
            hideExtraDays={true}
            markingType={'custom'}
            markedDates={{
              ...rangList,
              ...getDisabledDates(startDate, currentDate, aa),
            }}
          />
          {console.log('rangList => ', rangList)}
        </View>
        <View style={{ marginBottom: 30 }}>
          {/* <Text style={[homeStyle.dateText, { alignSelf: 'center' }]}>
            {' '}
            {selected}{' '}
          </Text> */}
          {/* <Text style={homeStyle.dayTime}> Time: {time}</Text> */}
          {/* {hideStatus ?
            <Text style={homeStyle.dayTime}> Status: {status}</Text>
            : null
          } */}
          {state?.shift?.record?.status != false ? (
            <Form>
              <View style={{ marginTop: 35 }}>
                <Text style={[homeStyle.dayReson, { marginHorizontal: 15 }]}>Time:</Text>
                <Item style={mainStyle.inputBorder}>
                  <CheckBox disabled={false} tintColors={{ true: '#302369' }} value={toggleCheckBox} onValueChange={newValue => setToggleCheckBox(newValue)} style={mainStyle.checkbox} />
                  <Text style={mainStyle.chkLabel2}>Whole Day</Text>
                </Item>
                {toggleCheckBox == false ? (
                  <View style={{ marginTop: 5 }}>
                    {Platform.OS === 'ios' ? (
                      <View style={{ paddingHorizontal: 15 }}>
                        <View style={styles.inputAndroid}>
                          <RNPickerSelect
                            onValueChange={itemValue => setSelectedModalValue(itemValue)}
                            onChange={() => setSelectedModalValueError('')}
                            items={addArray.map((from_time, i) => {
                              return { label: from_time, value: from_time };
                            })}
                          />
                        </View>
                        {selectedModalValueError ? (
                          <View>
                            <Text style={[mainStyle.required, { marginLeft: 25 }]}>{selectedModalValueError}</Text>
                          </View>
                        ) : null}
                      </View>
                    ) : null}
                    {Platform.OS === 'android' ? (
                      <View style={{ paddingHorizontal: 15 }}>
                        <View style={mainStyle.dayTpick}>
                          <Picker selectedValue={selectedModalValue} style={{ fontSize: 12 }} onValueChange={(itemValue, itemIndex) => setSelectedModalValue(itemValue)} onChange={() => setSelectedModalValueError('')}>
                            <Picker.Item label="From Time" />
                            {addArray?.map((from_time, i) => {
                              return <Picker.Item key={i} label={from_time} value={from_time} />;
                            })}
                          </Picker>
                        </View>
                        {selectedModalValueError ? (
                          <View>
                            <Text style={[mainStyle.required, { marginLeft: 25 }]}>{selectedModalValueError}</Text>
                          </View>
                        ) : null}
                      </View>
                    ) : null}
                    {Platform.OS === 'ios' ? (
                      <View style={{ paddingHorizontal: 15 }}>
                        <View style={styles.inputAndroid}>
                          <RNPickerSelect
                            onValueChange={itemValue => setSelectedModalValue1(itemValue)}
                            onChange={() => setSelectedModalValue1Error('')}
                            items={addArray.map((to_time, i) => {
                              return { label: to_time, value: to_time };
                            })}
                          />
                        </View>
                        {selectedModalValue1Error ? (
                          <View>
                            <Text style={[mainStyle.required, { marginLeft: 25 }]}>{selectedModalValue1Error}</Text>
                          </View>
                        ) : null}
                      </View>
                    ) : null}
                    {Platform.OS === 'android' ? (
                      <View style={{ paddingHorizontal: 15 }}>
                        <View style={[mainStyle.dayTpick, { marginTop: 10 }]}>
                          <Picker selectedValue={selectedModalValue1} style={{ fontSize: 12 }} onValueChange={(itemValue1, itemIndex1) => setSelectedModalValue1(itemValue1)} onChange={() => setSelectedModalValue1Error('')}>
                            <Picker.Item label="To Time" />
                            {addArray?.map((to_time, t) => {
                              return <Picker.Item key={t} label={to_time} value={to_time} />;
                            })}
                          </Picker>
                        </View>
                        {selectedModalValue1Error ? (
                          <View>
                            <Text style={[mainStyle.required, { marginLeft: 25 }]}>{selectedModalValue1Error}</Text>
                          </View>
                        ) : null}
                      </View>
                    ) : null}
                  </View>
                ) : null}
              </View>
              <Item style={[mainStyle.inputBorder]}>
                <Text style={homeStyle.dayReson}>Reason: </Text>
              </Item>
              <Item style={{ borderBottomWidth: 0, marginHorizontal: 15 }}>
                <Input style={[mainStyle.reInput, { width: 330 }]} value={reason} onChangeText={reason => setReason(reason)} onChange={() => setReasonError('')} placeholder="Select reason of leave" />
              </Item>
              <Text style={mainStyle.requiredre}>{reasonError}</Text>
              <View style={mainStyle.container}>
                <Item style={mainStyle.inputBorder}>
                  {buttonVisible !== 'CLOCKOUT' ? (
                    <Button block style={[mainStyle.logBtn, { backgroundColor: '#333333' }]} onPress={reasonSubmit}>
                      <Text style={[mainStyle.loginText, { color: '#ada8a8' }]}>Submit Request</Text>
                    </Button>
                  ) : (
                    <Button block style={mainStyle.logBtn} onPress={reasonSubmit}>
                      {isLoading ? <SkypeIndicator size={25} animating={true} isLoading={isLoading} color={'#fff'} /> : <Text style={mainStyle.loginText}>Submit Request</Text>}
                    </Button>
                  )}
                </Item>
              </View>
            </Form>
          ) : (
            <View style={{ padding: 15, alignItems: 'center' }}>
              <Text>{state?.shift?.record?.message}</Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );

  return Platform.OS == 'ios' ? <KeyboardStickyView style={styles.keyboardView}>{mainContent()}</KeyboardStickyView> : mainContent();
};
export default DayTimeOff;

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
  keyboardView: {},
});
