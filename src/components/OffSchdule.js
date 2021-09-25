/* eslint-disable eqeqeq */
/* eslint-disable no-unused-vars */
/* eslint-disable no-alert */
/* eslint-disable no-undef */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Text, View, ScrollView } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { Button, Item } from 'native-base';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';
import PTRView from 'react-native-pull-to-refresh';

const OffSchedule = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const [isLoading, setIsLoading] = useState(true);
  const [listAll, setListAll] = useState();
  const [errorData, setErrorData] = useState();
  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };
  useEffect(() => {
    const dayList = () => {
      fetch(environment.url + 'timeOffSchedules/' + state.userData.id, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + state.access_token,
        },
      })
        .then(response => response.json())
        .then(data => {
          console.log('data => ', data);
          if (data.status == true) {
            setListAll(data.data);
            setIsLoading(false);
          } else {
            alert(data.message);
            setErrorData(data);
            setIsLoading(false);
          }
        })
        .catch(error => {
          console.log(error);
          setIsLoading(false);
        });
      return () => (isMounted = false);
    };

    if (typeof userData !== 'undefined' || state.userData != null) {
      if (counter.count < 1) {
        dayList();
        setCount({ count: 1 });
      }
    }
  }, [counter.count, state.access_token, state.userData]);

  const dayListRefresh = () => {
    fetch(environment.url + 'timeOffSchedules/' + state.userData.id, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + state.access_token,
      },
    })
      .then(response => response.json())
      .then(data => {
        console.log('Refresh Data => ', data);
        if (data.status == true) {
          setListAll(data.data);
          setIsLoading(false);
        } else {
          alert(data.message);
          setIsLoading(false);
        }
      })
      .catch(error => {
        console.log(error);
        setIsLoading(false);
      });
    return () => (isMounted = false);
  };

  function _refresh() {
    dayListRefresh();
    return new Promise(resolve => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  }

  return (
    <PTRView onRefresh={_refresh}>
      <ScrollView style={{ backgroundColor: '#fff' }}>
        {state.currentShiftLive != false ? (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              backgroundColor: '#F8F8F8',
              marginBottom: 20,
            }}
            behavior="padding"
          >
            {isLoading ? (
              <View style={mainStyle.indcontainer}>
                <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
                  <View>
                    <UIActivityIndicator animating={true} size={45} color={'#302369'} />
                  </View>
                </OrientationLoadingOverlay>
              </View>
            ) : null}
            {listAll != undefined ? (
              <View style={{ marginTop: 10 }}>
                {Object.keys(listAll).map((el, i) => {
                  let servicew = moment(el);
                  let servicssec = servicew.format('MMMM D, YYYY');
                  return (
                    <View key={i} style={mainStyle.offDd}>
                      <View>
                        <Text style={mainStyle.dayTitle}>{servicssec}</Text>
                      </View>
                      {listAll[el].map((tt, index) => {
                        let ddd = moment(tt?.from_time, 'hh:mm A').format('hh:mm A');
                        let toto = moment(tt?.to_time, 'hh:mm A').format('hh:mm A');
                        return (
                          <View key={index}>
                            <View style={{ paddingTop: 2 }}>
                              {tt.whole_day === '0' ? (
                                <Text style={[mainStyle.dayTitle, { fontSize: 18, color: '#4D4F5C' }]}>
                                  {ddd} - {toto}
                                </Text>
                              ) : null}
                              {tt.whole_day === '1' ? <Text style={[mainStyle.dayTitle, { fontSize: 18, color: '#4D4F5C' }]}>Whole Day</Text> : null}
                            </View>
                            <View style={{ paddingTop: 2 }}>
                              <Text style={[mainStyle.dayTitle, { fontSize: 18, color: '#302369' }]}>Reason:</Text>
                            </View>
                            <View style={{ paddingTop: 5 }}>
                              <Text style={mainStyle.dayBottomText}>{tt.description}</Text>
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  );
                })}
                <View style={[mainStyle.container, { marginTop: 25 }]}>
                  <Item style={[mainStyle.inputBorder, { marginBottom: 20 }]}>
                    <Button block style={[mainStyle.logBtn, { marginTop: 0 }]} onPress={() => navigation.navigate('DayTimeOff')}>
                      <Text style={mainStyle.loginText}>Request Day/Time Off</Text>
                    </Button>
                  </Item>
                </View>
              </View>
            ) : null}
          </View>
        ) : (
          <View style={{ padding: 15, alignItems: 'center' }}>
            <Text style={{ color: '#333333' }}>No shift active</Text>
          </View>
        )}
      </ScrollView>
    </PTRView>
  );
};

export default OffSchedule;
