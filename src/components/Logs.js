/* eslint-disable quotes */
/* eslint-disable prettier/prettier */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-alert */
/* eslint-disable eqeqeq */
/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import { Card } from 'native-base';
import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { homeStyle } from '../style/homeStyle';
import { useStore, useUpdateStore } from '../services/Store';
import { mainStyle } from '../style/styleSheet';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import moment from 'moment';
import PTRView from 'react-native-pull-to-refresh';
import ApiService from '../hooks/ApiService';

const Logs = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const [userLog, setUserLog] = useState([]);
  const [isLoadingss, setIsLoadingss] = useState(true);
  const lengthArray = 5;
  const [noRecord, setNoRecord] = useState();
  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  function logList() {
    ApiService.post(
      'logs',
      {
        employee_id: state?.userData?.id,
      },
      state.access_token,
    )
      .then(loglists => {
        if (loglists.data.status == true) {
          var allData = loglists.data.data;
          setUserLog(allData);
          setIsLoadingss(false);
        } else if (loglists.data.status == false) {
          setNoRecord(loglists.data.message);
          setIsLoadingss(false);
        } else {
          alert('Something went wrong');
        }
      })
      .catch(error => {
        console.error(error);
        setIsLoadingss(false);
      });
  }

  function _refresh() {
    logList();
    return new Promise(resolve => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  }

  useEffect(() => {
    try {
      if (typeof state.userData !== 'undefined') {
        if (counter.count < 1) {
          logList();
          setCount({ count: 1 });
        }
      }
    } catch (e) {
      console.log(e);
      alert(e);
    }
  }, [state.userData, counter.count, state.access_token]);
  return (
    <PTRView onRefresh={_refresh}>
      <ScrollView style={{ backgroundColor: '#fff' }}>
        <View style={mainStyle.container} behavior="padding">
          {isLoadingss ? (
            <View style={mainStyle.indcontainer}>
              <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
                <View>
                  <UIActivityIndicator animating={true} size={45} color={'#302369'} />
                </View>
              </OrientationLoadingOverlay>
            </View>
          ) : null}
          {noRecord ? (
            <View style={{ padding: 15 }}>
              <Text>{noRecord}</Text>
            </View>
          ) : null}
          {userLog?.map((per, i) => {
            var perimeter_in = moment(per.created_at).format('hh:mm A');
            var park_date = moment(per.created_at).format('YYYY-MM-DD');
            var perimeter_out = moment(per?.clock_out_time, 'hh:mm A').format('hh:mm A');
            return (
              <View key={i}>
                {per?.event_type == "clockin" ? (
                  <Card style={homeStyle.logsCard}>
                    <View>
                      <Text style={[homeStyle.priText, { color: '#302369' }]}>Clock In</Text>
                    </View>
                    <View>
                      {per?.onShift == "true" ? (
                        <Text style={homeStyle.timeText}>
                          {per?.date}, {perimeter_in}
                        </Text>
                      ) : (
                        <Text style={homeStyle.timeText}>
                          {per?.date}, {perimeter_out}
                        </Text>
                      )}
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>
                        Name: {per?.employee?.firstname} {per?.employee?.lastname}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>ID No. : {per?.employee?.id}</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>Location: {per?.shift?.property?.address}</Text>
                    </View>
                  </Card>
                ) : null}
                {per?.event_type === "perimeterviolation" ? (
                  <Card style={homeStyle.logsCard}>
                    <View>
                      <Text style={homeStyle.priText}>Perimeter Violation</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.timeText}>
                        {per?.date}, {perimeter_in}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>
                        Name: {per?.employee?.firstname} {per?.employee?.lastname}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>ID No. : {per?.employee?.id}</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>Location: {per?.shift?.property?.address}</Text>
                    </View>
                  </Card>
                ) : null}
                {per?.event_type === "clockout" ? (
                  <Card style={homeStyle.logsCard}>
                    <View>
                      <Text style={[homeStyle.priText, { color: '#E51515' }]}>Clock Out</Text>
                    </View>
                    <View>
                      {per?.onShift == "true" ? (
                        <Text style={homeStyle.timeText}>
                          {per?.date}, {perimeter_in}
                        </Text>
                      ) : (
                        <Text style={homeStyle.timeText}>
                          {per?.date}, {perimeter_out}
                        </Text>
                      )}
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>
                        Name: {per?.employee?.firstname} {per?.employee?.lastname}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>ID No. : {per?.employee?.id}</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>Location: {per?.shift?.property?.address}</Text>
                    </View>
                  </Card>
                ) : null}
                {per?.report?.report_name === "Incident" ? (
                  <Card style={homeStyle.logsCard}>
                    <View>
                      <Text style={[homeStyle.priText, { color: 'red' }]}>{per?.report?.report_name} Report</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.timeText}>
                        {per?.date}, {perimeter_in}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>
                        Name: {per?.employee?.firstname} {per?.employee?.lastname}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>ID No. : {per?.employee?.id}</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>Location: {per?.location}</Text>
                    </View>
                  </Card>
                ) : null}
                {per?.licence_plate != null ? (
                  <Card style={homeStyle.logsCard}>
                    <View>
                      <Text style={[homeStyle.priText, { color: 'blue' }]}>Parking Ticket</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.timeText}>
                        {park_date}, {perimeter_in}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>
                        Name: {per?.client[0].clientname}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>ID No. : {per?.client[0].id}</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>Location: {per?.parking_location}</Text>
                    </View>
                  </Card>
                ) : null}
                {per?.event_type === "cancel" ? (
                  <Card style={homeStyle.logsCard}>
                    <View>
                      <Text style={[homeStyle.priText, { color: 'red' }]}>Violation Cancel</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.timeText}>
                        {per?.date}, {perimeter_in}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>
                        Name: {per?.employee?.firstname} {per?.employee?.lastname}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>ID No. : {per?.employee?.id}</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>Location: {per?.shift?.property?.address}</Text>
                    </View>
                  </Card>
                ) : null}
                {per?.event_type === "travel" ? (
                  <Card style={homeStyle.logsCard}>
                    <View>
                      <Text style={[homeStyle.priText, { color: 'green' }]}>Travel Report</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.timeText}>
                        {per?.date}, {perimeter_in}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>
                        Name: {per?.employee?.firstname} {per?.employee?.lastname}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>ID No. : {per?.employee?.id}</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>Location: {per?.shift?.property?.address}</Text>
                    </View>
                  </Card>
                ) : null}
                {per?.report?.report_name == "Hourly" ? (
                  <Card style={homeStyle.logsCard}>
                    <View>
                      <Text style={[homeStyle.priText, { color: '#b21313' }]}>{per?.report?.report_name} Report</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.timeText}>
                        {per?.date}, {perimeter_in}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>
                        Name: {per?.employee?.firstname} {per?.employee?.lastname}
                      </Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>ID No. : {per?.employee?.id}</Text>
                    </View>
                    <View>
                      <Text style={homeStyle.oneText}>Location: {per?.location}</Text>
                    </View>
                  </Card>
                ) : null}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </PTRView>
  );
};

export default Logs;
