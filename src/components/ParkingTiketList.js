/* eslint-disable no-unused-vars */
/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, SafeAreaView, TouchableOpacity, StyleSheet } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';
import PTRView from 'react-native-pull-to-refresh';
import moment from 'moment';

const ParkingTicketList = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const [isLoadingss, setIsLoadingss] = useState(true);
  const [allParking, setAllParking] = useState([]);
  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  const parkListRefresh = () => {
    fetch(environment.url + 'allparking', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + state.access_token,
      },
    })
      .then(response => response.json())
      .then(data => {
        console.log(data, ' response');
        if (data.status == true) {
          if (allParking != 'undefined') {
            setAllParking(data.data);
            setIsLoadingss(false);
          }
        }
      })
      .catch(error => {
        console.error(error);
        setIsLoadingss(false);
      });
  };

  function _refresh() {
    parkListRefresh();
    console.log('sd');
    return new Promise(resolve => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  }

  useEffect(() => {
    const parkList = () => {
      fetch(environment.url + 'allparking', {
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
            if (allParking != 'undefined') {
              setAllParking(data.data);
              setIsLoadingss(false);
            }
          }
        })
        .catch(error => {
          console.error(error);
          setIsLoadingss(false);
        });
    };

    if (typeof state.userData.id !== 'undefined' || state.userData.id != null) {
      if (counter.count < 1) {
        parkList();
        setCount({ count: 1 });
      }
    }
  }, [allParking, counter.count, state.access_token, state.userData.id]);

  return (
    <SafeAreaView style={styles.container}>
      <PTRView onRefresh={_refresh}>
        <ScrollView style={{ backgroundColor: '#fff' }}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              backgroundColor: '#F8F8F8',
              marginBottom: 20,
            }}
            behavior="padding"
          >
            {isLoadingss ? (
              <View style={mainStyle.indcontainer}>
                <OrientationLoadingOverlay visible={true} color="#fff" message="Loading..." indicatorSize="large" messageFontSize={18}>
                  <View>
                    <UIActivityIndicator animating={true} size={45} color={'#fff'} />
                  </View>
                </OrientationLoadingOverlay>
              </View>
            ) : null}
            {allParking.map((list, i) => {
              let date_for = moment(list?.created_at).format('hh:mm A ddd, D MMM');
              return (
                <View key={i} style={[mainStyle.parkTiketMain, { marginTop: 10 }]}>
                  <View style={mainStyle.addShadwo}>
                    <Text style={{ color: '#515C6F', fontSize: 12 }}>{date_for}</Text>
                    <View style={{ paddingTop: 2 }}>
                      <Text
                        style={{
                          color: '#232323',
                          fontSize: 14,
                        }}
                      >
                        {list?.client.map((c, l) => {
                          return (
                            <Text key={l}>
                              <Text
                                style={{
                                  color: '#302369',
                                  fontSize: 14,
                                }}
                              >
                                Client:{' '}
                              </Text>{' '}
                              {c?.contactname}
                            </Text>
                          );
                        })}
                      </Text>
                    </View>
                    <View style={{ paddingTop: 2 }}>
                      <Text
                        style={{
                          color: '#232323',
                          fontSize: 14,
                        }}
                      >
                        <Text
                          style={{
                            color: '#302369',
                            fontSize: 14,
                          }}
                        >
                          Location:{' '}
                        </Text>{' '}
                        {list?.parking_location}
                      </Text>
                    </View>
                    <View style={{ paddingTop: 10 }}>
                      <Text
                        style={{
                          color: '#232323',
                          fontSize: 14,
                        }}
                      >
                        <Text
                          style={{
                            color: '#302369',
                            fontSize: 14,
                          }}
                        >
                          Vehicle Type:{' '}
                        </Text>{' '}
                        {list?.vechicletype[0].vehicle_type_name}
                      </Text>
                    </View>
                    <View style={{ paddingTop: 2 }}>
                      <Text
                        style={{
                          color: '#232323',
                          fontSize: 14,
                        }}
                      >
                        <Text
                          style={{
                            color: '#302369',
                            fontSize: 14,
                          }}
                        >
                          Make:{' '}
                        </Text>{' '}
                        {list?.vechiclemake[0].vehicle_make_name}
                      </Text>
                    </View>
                    <View style={{ paddingTop: 2 }}>
                      <Text
                        style={{
                          color: '#232323',
                          fontSize: 14,
                        }}
                      >
                        <Text
                          style={{
                            color: '#302369',
                            fontSize: 14,
                          }}
                        >
                          Model:{' '}
                        </Text>{' '}
                        {list?.vechiclemodel[0].vehicle_model_name}
                      </Text>
                    </View>
                    <View style={{ paddingTop: 2 }}>
                      <Text
                        style={{
                          color: '#232323',
                          fontSize: 14,
                        }}
                      >
                        <Text
                          style={{
                            color: '#302369',
                            fontSize: 14,
                          }}
                        >
                          License Plate:{' '}
                        </Text>{' '}
                        {list?.licence_plate}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}
            <View style={mainStyle.buttonPark}>
              <TouchableOpacity style={mainStyle.parkButton} onPress={() => navigation.navigate('ParkingTicket')}>
                <Text style={mainStyle.parkButtonText}>Create Parking Ticket</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </PTRView>
    </SafeAreaView>
  );
};

export default ParkingTicketList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
