/* eslint-disable eqeqeq */
/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import MapBOX from './MapBOX';
import { Form, Item, Button } from 'native-base';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { useStore, useUpdateStore } from '../services/Store';
import { useGeoPosition, useUpdateGeoPosition } from '../services/GeoPosition';

const HourlyEnteries = ({ navigation }) => {
  const state = useStore();
  const geoPosition = useGeoPosition();
  const setState = useUpdateStore();
  const toggleModal = () => {
    navigation.navigate('IncidentReport');
  };
  const toggleModal2 = () => {
    navigation.navigate('HourlyReport');
  };
  const gotoParkingTicket = () => {
    navigation.navigate('ParkingTicketList');
  };

  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container} behavior="padding">
        {state.currentShiftLive != true && state.currentShiftLive != false ? (
          <View style={mainStyle.indcontainer}>
            <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
              <View>
                <UIActivityIndicator animating={true} size={45} color={'#302369'} />
              </View>
            </OrientationLoadingOverlay>
          </View>
        ) : null}
        <MapBOX />
        {state.currentShiftLive != false ? (
          <Form style={{ marginTop: 20 }}>
            <Item style={mainStyle.clockBorder}>
              <Button block style={mainStyle.clockoutBtn} onPress={toggleModal2}>
                <Text style={mainStyle.clockoutText}>Hourly Report</Text>
              </Button>
            </Item>
            <Item style={mainStyle.clockBorder}>
              <Button block style={mainStyle.checkBtn} onPress={toggleModal}>
                <Text style={mainStyle.checkText}>Incident Report</Text>
              </Button>
            </Item>
            <Item style={mainStyle.clockBorder}>
              <Button
                block
                style={[
                  mainStyle.clockoutBtn,
                  {
                    marginBottom: 10,
                    backgroundColor: '#fff',
                    borderWidth: 1,
                    borderColor: '#3B86FF',
                  },
                ]}
                onPress={gotoParkingTicket}
              >
                <Text style={[mainStyle.clockoutText, { color: '#3B86FF' }]}>Parking Tickets</Text>
              </Button>
            </Item>
          </Form>
        ) : (
          <View style={{ padding: 15 }}>
            <Text>No shift active</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};
export default HourlyEnteries;
