/* eslint-disable eqeqeq */
/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import PTRView from 'react-native-pull-to-refresh';
import IconEnt from 'react-native-vector-icons/Entypo';
import IonCons from 'react-native-vector-icons/Ionicons';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import Modal from 'react-native-modal';
import environment from '../environment';
import { useStore, useUpdateStore } from '../services/Store';
import moment from 'moment';
import ApiService from '../hooks/ApiService';

IconEnt.loadFont();

const Notifications = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState([]);
  const [singleNotification, setSingleNotification] = useState({});
  const setState = useUpdateStore();
  const state = useStore();

  console.log(singleNotification);
  const openModal = (notify, i) => {
    setSingleNotification(notify);
    notification.data[i].seen = 1;
    setNotification({ ...notification });
    setIsModalVisible(true);
    ApiService.post(
      'updateNotication',
      {
        id: notify.id,
      },
      state.access_token,
    ).then(response => {
      if (response.data.status == true) {
        console.log('checl => ', response);
      } else {
        console.log(response.data.message);
      }

    })
      .catch(error => {
        console.error(error);
      });

  };

  function getNotification() {
    try {
      fetch(environment.url + 'allNotication/' + state.userData.id, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + state.access_token,
        },
      }).then(response => response.json()).then(res => {
        if (res.status === true) {
          setNotification(res);
          setIsLoading(false);
        }
        else {
          console.log(res.message);
          setIsLoading(false);
        }
      }).catch(error => {
        console.error(error);
        setIsLoading(false);
      });
      return () => { };
    } catch (e) {
      console.log(e);
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getNotification();
  }, []);

  function _refresh() {
    getNotification();
    return new Promise(resolve => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  }

  const cancelModel = () => {
    setIsModalVisible(false);
  };

  return (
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
          {isLoading ? (
            <View style={mainStyle.indcontainer}>
              <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
                <View>
                  <UIActivityIndicator animating={true} size={45} color={'#302369'} />
                </View>
              </OrientationLoadingOverlay>
            </View>
          ) : null}
          <Modal isVisible={isModalVisible} animationType="slide" swipeDirection="left">
            <View style={mainStyle.modelMain}>
              <TouchableOpacity style={mainStyle.notiBtn} onPress={cancelModel}>
                <IonCons name="close" style={{ backgroundColor: '#d60e0e', borderRadius: 2, paddingHorizontal: 5 }} size={20} color="#fff" />
              </TouchableOpacity>
              <View style={{ borderWidth: 1, borderColor: '#302369', padding: 13, marginTop: 10 }}>
                <Text style={{ color: '#302369', fontSize: 16 }}>{singleNotification?.subject}</Text>
                <View style={{ paddingLeft: 7, marginTop: 10 }}>
                  <Text style={{ color: '#333333' }}>{singleNotification?.description}</Text>
                </View>
              </View>
            </View>
          </Modal>
          {notification?.data?.map((notify, i) => {
            var notify_time = moment(notify?.created_at, 'hh:mm A').format('hh:mm A');
            return (
              <View key={i}>
                <TouchableOpacity onPress={() => openModal(notify, i)}>
                  <View style={mainStyle.notifyTop}>
                    <View>
                      <Text style={mainStyle.notificationText}>{notify?.subject}</Text>
                    </View>
                    <View>
                      <Text style={mainStyle.notificationText}>{notify_time}</Text>
                    </View>
                  </View>
                  <View style={[mainStyle.notifyTop, mainStyle.notifyTop1]}>
                    <View style={{ width: '93%', marginBottom: 5 }}>
                      <Text style={mainStyle.notifyBottonTex}>{notify?.description.substr(0, 30) + '...'}</Text>
                    </View>
                    <View>
                      {notify.seen == 0 ? (
                        <IconEnt name="dot-single" color="#E17739" size={30} />
                      ) : (
                        <Text />
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}

        </View>
      </ScrollView>
    </PTRView>
  );
};

export default Notifications;
