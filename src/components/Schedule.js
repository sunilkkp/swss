/* eslint-disable no-sequences */
/* eslint-disable no-shadow */
/* eslint-disable eqeqeq */
/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import { Button, Item } from 'native-base';
import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, useWindowDimensions } from 'react-native';
import { Calendar } from 'react-native-calendars';
import PTRView from 'react-native-pull-to-refresh';
import { homeStyle } from '../style/homeStyle';
import { mainStyle } from '../style/styleSheet';
import useDate from '../hooks/useDate';
import moment from 'moment';
import { UIActivityIndicator, DotIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';

const testIDs = require('../testIDs');
const theme = {
  'stylesheet.calendar.header': {
    week: {
      marginTop: 7,
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: '#E9E9F0',
      padding: 10,
      paddingBottom: 10,
      marginLeft: 2,
      marginRight: 2,
    },
    dayHeader: {
      textAlign: 'center',
      color: '#A3A6B4',
      backgroundColor: '#E9E9F0',
      textTransform: 'uppercase',
      fontSize: 11,
    },
  },
  monthTextColor: '#302369',
  arrowColor: '#A4AFB7',
  'stylesheet.day.basic': {
    base: {
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      width: 49,
      height: 45,
    },
  },
  'stylesheet.calendar.main': {
    week: {
      marginTop: 1,
      flexDirection: 'row',
      justifyContent: 'center',
    },
  },
};

const Schedule = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const { todayLogDate, currentdate } = useDate();
  const [selected, setSelected] = useState(todayLogDate);
  const [location, setLocation] = useState({});
  const [startTime, setStartTime] = useState('10:00:02');
  const [endTime, setEndTime] = useState('15:30:02');
  var d = new Date();
  var n = moment(d).format('M');
  let yearGet = moment(d).format('Y');
  const [currentYear, setCurrentYear] = useState(yearGet);
  const [current, setCurrent] = useState(n);
  const [wwww, setWwww] = useState({});
  const [checkCurrentStatus, setCheckCurrentStatus] = useState();
  const [statusChk, setStatusChk] = useState('');
  const [hideStatus, setHideStatus] = useState(false);
  const [markdates, setmarkdates] = useState({});
  const windowWidth = useWindowDimensions().width;
  const [listAll, setListAll] = useState();
  const onDayPress = day => {
    var sss = day.dateString;
    let serviceDate = moment(sss);
    let servicsseDate = serviceDate.format('MMMM D, YYYY');
    for (let z in location) {
      if (sss == z) {
        let st_time = location[z].start_time;
        let et_time = location[z].end_time;
        // let addres = location[z].property.address;
        // setAddrress(addres);
        setStartTime(st_time);
        setEndTime(et_time);
      }
    }
    for (let status in checkCurrentStatus) {
      if (sss == status) {
        let statusValue = checkCurrentStatus[status].status;
        setStatusChk(statusValue);
        setHideStatus(true);
      }
    }
    setSelected(servicsseDate);
  };
  const [isLoadingBtn, setIsLoadingBtn] = useState(false);
  const daySubmit = () => {
    setIsLoadingBtn(true);
    setTimeout(() => {
      navigation.navigate('DayTimeOff');
      setIsLoadingBtn(false);
    }, 5000);
  };

  const offSchedule = () => {
    navigation.navigate('OffSchdule');
  };

  /*================Loader Page ==================*/

  const [isLoadingss, setIsLoadingss] = useState(true);
  const loaderDD = () => {
    setTimeout(() => {
      setIsLoadingss(false);
    }, 3000);
  };

  /*================End Loader  ==================*/

  /*================== Call Api ===================== */

  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  useEffect(() => {
    let isMounted = true;
    function abc(respData, dataReqOff, crDate) {
      var aa = {};
      for (let x in respData) {
        // if (dataReqOff[x] && dataReqOff[x].status == 'pending') {
        //   markdates[x] = {
        //     selected: true,
        //     customStyles: {
        //       container: {
        //         backgroundColor: '#E5A052',
        //         borderRadius: 0,
        //       },
        //       text: {
        //         color: '#fff',
        //       },
        //     },
        //   };
        // } else if (dataReqOff[x] && dataReqOff[x].status == 'reject') {
        //   markdates[x] = {
        //     selected: true,
        //     customStyles: {
        //       container: {
        //         backgroundColor: 'red',
        //         borderRadius: 0,
        //       },
        //       text: {
        //         color: '#fff',
        //       },
        //     },
        //   };
        // } else if (dataReqOff[x] && dataReqOff[x].status == 'approved') {
        //   markdates[x] = {
        //     selected: true,
        //     customStyles: {
        //       container: {
        //         backgroundColor: 'green',
        //         borderRadius: 0,
        //       },
        //       text: {
        //         color: '#fff',
        //       },
        //     },
        //   };
        // } else
        if (x == crDate) {
          markdates[x] = {
            selected: true,
            customStyles: {
              container: {
                backgroundColor: '#E5A052',
                borderRadius: 0,
              },
              text: {
                color: '#fff',
              },
            },
          };
        } else {
          markdates[x] = {
            selected: true,
            customStyles: {
              container: {
                backgroundColor: '#A3A6B4',
                borderRadius: 0,
              },
              text: {
                color: '#fff',
              },
            },
          };
        }
        aa[x] = markdates[x];
      }
      setWwww(aa);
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
          console.log('Schedule Data => ', data);
          if (isMounted) {
            if (data.status == true) {
              var arraySchdule = data.send_schedule;
              var listDate = data.listing;
              let randerData = data.send_schedule;
              let dataTimeOff = data.send_timeoff;
              setLocation(arraySchdule);
              setListAll(listDate);
              setCheckCurrentStatus(dataTimeOff);
              let mm = currentdate;
              abc(randerData, dataTimeOff, mm);
              setIsLoadingss(false);
            } else {
              setIsLoadingss(false);
            }
          }
        })
        .catch(error => {
          console.log(error);
          setIsLoadingss(false);
        });
      return () => (isMounted = false);
    };

    if (typeof userData !== 'undefined' || state.userData != null) {
      if (counter.count < 1) {
        loaderDD();
        monthSchedule();
        setCount({ count: 1 });
      }
    }
  }, [counter.count, currentdate, markdates, state.access_token, state.userData]);

  const monthScheduleRefresh = () => {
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
          var arraySchdule = data.send_schedule;
          setLocation(arraySchdule);
          setIsLoadingss(false);
        } else {
          setIsLoadingss(false);
        }
      })
      .catch(error => {
        console.log(error);
        setIsLoadingss(false);
      });
  };

  function _refresh() {
    console.log('Schedule');
    monthScheduleRefresh();
    return new Promise(resolve => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  }

  /*================== End Api  ===================== */
  var output;
  return (
    <PTRView onRefresh={_refresh}>
      <ScrollView style={{ backgroundColor: '#fff' }}>
        <View style={homeStyle.container}>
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
              style={homeStyle.calendar}
              calendarWidth={windowWidth}
              theme={theme}
              hideExtraDays={true}
              onMonthChange={month => {
                setCurrent(month.month), setCurrentYear(month.year);
              }}
              onDayPress={onDayPress}
              disableArrowLeft={(() => {
                var d = new Date();
                var n = d.getMonth();
                if (n - current > 0) {
                  return true;
                }
                return false;
              })()}
              markingType={'custom'}
              markedDates={wwww}
            />
          </View>
          {listAll != undefined ? (
            <View>
              {Object.keys(listAll).map((ee, i) => {
                let servicew = moment(ee);
                let getMM = new Date();
                let MM = moment(ee).format('M');
                let yyy = moment(ee).format('Y');
                let servicssec = servicew.format('MMMM D, YYYY');
                if (MM == current && yyy == currentYear) {
                  return (
                    <View key={i} style={homeStyle.addsssss}>
                      <Text style={homeStyle.dateText}>{servicssec}</Text>
                      {listAll[ee].map((listMonth, index) => {
                        let s_time = moment(listMonth.start, 'hh:mm A').format('hh:mm A');
                        let e_time = moment(listMonth.end, 'hh:mm A').format('hh:mm A');
                        return (
                          <View key={index} style={{ marginBottom: 10, marginTop: 4 }}>
                            <Text style={[homeStyle.timeFont, { fontSize: 15 }]}>
                              {s_time} - {e_time}
                            </Text>
                            <Text style={[homeStyle.timebottomText, { fontSize: 14 }]}>{listMonth?.property?.name == 'undefined' || listMonth?.property?.name == null ? 'Mohali' : listMonth?.property?.name}</Text>
                            <Text style={[homeStyle.timebottomText, { fontSize: 14 }]}>{listMonth?.description}</Text>
                          </View>
                        );
                      })}
                    </View>
                  );
                }
              })}
            </View>
          ) : null}
          <View style={mainStyle.container}>
            <Item style={mainStyle.inputBorder}>
              <Button
                block
                style={[
                  mainStyle.logBtn,
                  {
                    backgroundColor: '#F8F8F8',
                    borderWidth: 1,
                    borderColor: '#302369',
                  },
                ]}
                onPress={offSchedule}
              >
                <Text style={[mainStyle.loginText, { color: '#302369' }]}>Day/Time Off Schedule</Text>
              </Button>
            </Item>
            <Item style={[mainStyle.inputBorder, { marginBottom: 20 }]}>
              <Button block style={[mainStyle.logBtn, { marginTop: 0 }]} onPress={daySubmit}>
                {isLoadingBtn ? <DotIndicator size={8} animating={true} isLoading={isLoadingBtn} color={'#fff'} /> : <Text style={mainStyle.loginText}>Request Day/Time Off</Text>}
              </Button>
            </Item>
          </View>
        </View>
      </ScrollView>
    </PTRView>
  );
};

export default Schedule;
