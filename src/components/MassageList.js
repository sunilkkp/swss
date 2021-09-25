/* eslint-disable no-shadow */
/* eslint-disable no-unused-vars */
/* eslint-disable eqeqeq */
/* eslint-disable no-alert */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Alert, TextInput } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { Avatar } from 'react-native-elements';
import environment from '../environment';
import PTRView from 'react-native-pull-to-refresh';
import { useStore, useUpdateStore } from '../services/Store';
import Modal from 'react-native-modal';
import ApiService from '../hooks/ApiService';

const MassageList = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [massageList, setMassageList] = useState([]);
  const [msg, setMsg] = useState('');
  const [msgError, setMsgError] = useState('');
  const [adminMsg, setAdminMsg] = useState('');
  const [subMsg, setSubMsg] = useState('');
  const [isLoadingss, setIsLoadingss] = useState(false);
  console.log('massageList => {', massageList);
  function massageGroupList() {
    setIsLoadingss(true);
    ApiService.post(
      'getgroups',
      {
        user_id: state.userData?.id,
        user_type: 'App\\Employee',
      },
      state.access_token,
    )
      .then(data => {
        console.log('datta => ', data);
        if (data.data.status == true) {
          setMassageList(data.data.data);
          setIsLoadingss(false);
        } else if (data.data.status == false) {
          setAdminMsg(data);
          setIsLoadingss(false);
        } else {
          alert('Something went wrong');
          setIsLoadingss(false);
        }
      })
      .catch(error => {
        console.error(error);
        setIsLoadingss(false);
      });
  }

  function _refresh() {
    setIsLoadingss(false);
    massageGroupList();
    return new Promise(resolve => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  }

  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  useEffect(() => {
    if (typeof state.userData !== 'undefined') {
      if (counter.count < 1) {
        massageGroupList();
        setCount({ count: 1 });
      }
    }
  }, []);

  const openModal = () => {
    setIsModalVisible(true);
  };
  const cancelModel = () => {
    setIsModalVisible(false);
  };
  const clearState = () => {
    setMsg('');
    setSubMsg('');
  };

  const submit = () => {
    if (msg !== '') {
      setIsLoadingss(true);
      ApiService.post(
        'employeeCreatethread',
        {
          user_id: state.userData?.id,
          user_type: 'App\\Employee',
          recipients: 'all-admins',
          message: msg,
          subject: subMsg,
        },
        state.access_token,
      )
        .then(data => {
          console.log('create data => ', data);
          if (data.data.status == true) {
            setIsModalVisible(false);
            const getallData = data.data.data;
            getallData.user = data.data.user;
            massageList.push(getallData);
            setMassageList(massageList);
            setIsLoadingss(false);
          } else {
            alert(data.data.message);
            setIsLoadingss(false);
          }
          clearState();
        })
        .catch(error => {
          console.error(error);
          setIsLoadingss(false);
        });
    }
    if (msg !== '') {
      setMsgError('');
    } else {
      setMsgError('Field is required*');
    }
  };

  return (
    <PTRView onRefresh={_refresh}>
      <ScrollView>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            backgroundColor: '#F8F8F8',
            marginBottom: 20,
          }}
          behavior="padding"
        >
          <Modal isVisible={isModalVisible} animationType="slide" swipeDirection="left">
            <View style={mainStyle.modelMain}>
              <View style={{ padding: 10, alignItems: 'center' }}>
                <Avatar size="medium" rounded source={require('../assets/avas.png')} />
              </View>
              <Text style={{ paddingHorizontal: 10, paddingVertical: 10 }}>To: All Admin</Text>
              <View style={mainStyle.modelInput}>
                <Text style={{ marginLeft: 5 }}> Subject </Text>
              </View>
              <View style={[mainStyle.modelInput, { marginTop: 0 }]}>
                <TextInput style={mainStyle.modelInner} underlineColorAndroid="transparent" multiline={true} value={subMsg} onChangeText={subMsg => setSubMsg(subMsg)} />
              </View>

              <View style={mainStyle.modelInput}>
                <Text style={{ marginLeft: 5 }}> Message </Text>
              </View>
              <View style={[mainStyle.modelInput, { marginTop: 0 }]}>
                <TextInput underlineColorAndroid="transparent" style={[mainStyle.modelInner]} multiline={true} numberOfLines={5} value={msg} onChangeText={msg => setMsg(msg)} onChange={() => setMsgError('')} />
              </View>
              {msgError ? (
                <View style={{ padding: 5, marginHorizontal: 4, paddingTop: 0 }}>
                  <Text style={{ color: 'red' }}>{msgError}</Text>
                </View>
              ) : null}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 20 }}>
                <Text>&nbsp;</Text>
                <TouchableOpacity style={[mainStyle.modelBtn, { width: '30%' }]} onPress={() => submit()}>
                  {/* {isLoadingss ? (
                  <Text style={mainStyle.modalSend}>
                    <SkypeIndicator size={25} animating={true} isLoading={isLoadingss} color={'#fff'} />
                  </Text>
                ) : ( */}
                  <Text style={mainStyle.modalSend}>Send</Text>
                  {/* )} */}
                </TouchableOpacity>
                <TouchableOpacity style={{ marginTop: 10, width: '40%' }} onPress={() => cancelModel()}>
                  <Text style={{ color: 'red', padding: 7, fontSize: 15 }}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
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
          </View>
          <View style={{ alignItems: 'flex-end', marginHorizontal: 10, marginTop: 10 }}>
            <TouchableOpacity onPress={openModal} style={mainStyle.newTheard}>
              <Text style={{ color: '#fff', paddingHorizontal: 10 }}>Create New Thread</Text>
            </TouchableOpacity>
          </View>
          {massageList.length == 0 ? (
            <View style={{ justifyContent: 'center', alignItems: 'center', marginVertical: 20 }}>
              <Text>{adminMsg?.data?.message}</Text>
            </View>
          ) : null}
          {massageList?.map((list, i) => {
            return (
              <View key={i}>
                <TouchableOpacity style={{ marginTop: 15 }} onPress={() => navigation.navigate('Message', { id: list?.id })}>
                  <View style={{ marginHorizontal: 25 }}>
                    <View>
                      <Text style={mainStyle.notificationText}> {list?.group_name}</Text>
                    </View>
                  </View>
                  <View style={[mainStyle.notifyTop1, { marginHorizontal: 25, padding: 5 }]}>
                    <View style={{ width: '100%', marginBottom: 5 }}>
                      <Text style={mainStyle.notifyBottonTex}>{list?.user?.firstname}</Text>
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

export default MassageList;
