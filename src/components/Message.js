/* eslint-disable prettier/prettier */
/* eslint-disable no-shadow */
/* eslint-disable eqeqeq */
/* eslint-disable no-unused-vars */
/* eslint-disable no-alert */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Image, Platform, TextInput } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Icon from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Ionicons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { mainStyle } from '../style/styleSheet';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import { ActionSheet, Root, Content, Header } from 'native-base';
import { Avatar } from 'react-native-elements';
import { useContext } from 'react';

import moment from 'moment';
import KeyboardStickyView from 'rn-keyboard-sticky-view';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';
import ApiService from '../hooks/ApiService';

Icon.loadFont();
Feather.loadFont();
Entypo.loadFont();

const Message = props => {
  const state = useStore();
  const setState = useUpdateStore();
  const [msg, setMsg] = useState('');
  const [groupMassage, setGroupMassage] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const scrollViewRef = useRef();
  var env = environment.assestUrl;
  var predate = null;
  var predatead = null;
  const clearState = () => {
    setMsg('');
  };

  console.log(groupMassage, ' => groupMassage');

  /* ============  Images Functionality ============== */
  const toggleModal = () => {
    const BUTTONS = ['Take Photo', 'Choose Photo Library', 'Cancel'];
    ActionSheet.show(
      {
        options: BUTTONS,
        cancelButtonIndex: 2,
        title: 'Select a photo',
      },
      buttonIndex => {
        switch (buttonIndex) {
          case 0:
            openCamera();
            console.log('sdfsdf');
            break;
          case 1:
            openGallery();
            break;
          default:
            break;
        }
      },
    );
  };

  const uploadPic = images => {
    try {
      if (Array.isArray(images)) {
        setIsLoading(true);
        images.forEach(photo => {
          ApiService.post(
            'esendmessage',
            {
              employee_id: state.userData.id,
              message: '',
              group_id: props.route.params.id,
              userable_type: 'App\\employee',
              message_type: 'image',
              from: 'employee',
              photo: photo,
            },
            state.access_token,
          )
            .then(sendSms => {
              console.log(sendSms, 'sendSms');
              if (sendSms.data.status === true) {
                console.log(sendSms.data.message);
                var tt = sendSms.data.data;
                tt.forEach((kk, i) => {
                  groupMassage.message.push(kk);
                });
                setGroupMassage(groupMassage);
                clearState();
                setIsLoading(false);
              } else {
                alert(sendSms.data.error);
                setIsLoading(false);
              }
            })
            .catch(error => {
              console.error(error);
              setIsLoading(false);
            });
        });
      }
    } catch (e) {
      console.log(e);
      setIsLoading(false);
    }
  };

  const openCamera = () => {
    launchCamera(
      {
        maxWidth: 1024,
        maxHeight: 1024,
        includeBase64: true,
        mediaType: 'photo',
      },
      function (response) {
        uploadPic(response.assets);
      },
    );
  };

  const openGallery = () => {
    launchImageLibrary(
      {
        maxWidth: 1024,
        maxHeight: 1024,
        includeBase64: true,
        mediaType: 'photo',
      },
      function (response) {
        uploadPic(response.assets);
      },
    );
  };

  /* ============ End Images Functionality ============== */

  const messagePop = () => {
    if (msg !== '') {
      ApiService.post(
        'esendmessage',
        {
          employee_id: state.userData.id,
          message: msg,
          group_id: props.route.params.id,
          userable_type: 'App\\employee',
          message_type: 'text',
          from: 'employee',
        },
        state.access_token,
      )
        .then(sendSms => {
          console.log(sendSms, 'sendSms');
          if (sendSms.status === 200) {
            console.log(sendSms.data.message);
            var tt = sendSms.data.data;
            tt.forEach((kk, i) => {
              groupMassage.message.push(kk);
            });
            setGroupMassage(groupMassage);
            clearState();
          } else {
            alert(sendSms.data.error);
          }
        })
        .catch(error => {
          console.error(error);
        });
    } else {
      console.log('Massage field is not empty');
    }
  };

  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  useEffect(() => {
    function getGroupList() {
      fetch(environment.url + 'emessages/' + props.route.params.id + '/' + state.userData.id, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + state.access_token,
        },
      })
        .then(response => response.json())
        .then(getGroup => {
          if (getGroup.status == true) {
            setGroupMassage(getGroup.data);
            setIsLoading(false);
          }
        })
        .catch(error => {
          console.error(error);
          setIsLoading(false);
        });
      return () => { };
    }

    if (counter.count < 1) {
      getGroupList();
      setCount({ count: 1 });
    }
    return () => { };
  }, [counter.count, props.route.params.id, state.access_token, state.userData.id]);

  const mainContent = () => (
    <View style={{ flexDirection: 'column', width: '100%', height: '100%' }}>
      <View style={{ flex: 1 }}>
        <View style={[mainStyle.boxSh, { padding: 7, alignItems: 'center' }]}>
          <Avatar size="medium" rounded source={require('../assets/avas.png')} />
          {typeof groupMassage?.group_user !== undefined ? (
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: 15,
                marginLeft: 0,
                width: '98%',
              }}
            >
              {groupMassage?.group_user?.map((group, g) => {
                return (
                  <View key={g}>
                    <Text
                      style={{
                        fontSize: 12,
                        paddingTop: 3,
                      }}
                    >
                      {' '}
                      {group?.groupable?.firstname}
                      {group?.groupable?.firstname ? <Text /> : null}
                    </Text>
                  </View>
                );
              })}
            </View>
          ) : null}
        </View>
        <ScrollView ref={scrollViewRef} onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}>
          {isLoading ? (
            <View style={mainStyle.indcontainer}>
              <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
                <View>
                  <UIActivityIndicator animating={true} size={45} color={'#302369'} />
                </View>
              </OrientationLoadingOverlay>
            </View>
          ) : null}
          <Root>
            <Content>
              <View style={{ marginBottom: 60 }}>
                <View>
                  {typeof groupMassage?.message !== undefined ? (
                    <View>
                      {groupMassage?.message?.map((sig, n) => {
                        var aaa = moment(sig?.created_at).format('dddd, MMMM D, h:mm A');
                        return (
                          <View key={n}>
                            {/* {sig?.from == 'admin' ? ( */}
                            <View>
                              {predatead != aaa ? (
                                <Text
                                  style={{
                                    alignSelf: 'center',
                                    fontSize: 12,
                                    padding: 10,
                                  }}
                                >
                                  {' '}
                                  {aaa}
                                </Text>
                              ) : null}
                              <Text style={{ display: 'none' }}>{(predatead = aaa)}</Text>
                              {sig?.from == 'admin' ? (
                                <View>
                                  {sig.message_type === 'image' ? (
                                    <View style={styles.msgBoxRygtAdmin}>
                                      <View style={{ margin: 2 }}>
                                        <Image style={mainStyle.wwImg} source={{ uri: env + sig.message }} />
                                      </View>
                                    </View>
                                  ) : null}
                                  {sig.message_type === 'text' ? (
                                    <View style={[styles.msgBox]}>
                                      <Text style={{ marginLeft: 5 }}>{sig?.message}</Text>
                                    </View>
                                  ) : null}
                                </View>
                              ) : (
                                <View>
                                  {sig.message_type === 'image' ? (
                                    <View style={styles.msgBoxRygt22}>
                                      <View style={{ margin: 2 }}>
                                        <Image style={mainStyle.wwImg} source={{ uri: env + sig.message }} />
                                      </View>
                                    </View>
                                  ) : null}
                                  {sig.message_type === 'text' ? (
                                    <View style={[styles.msgBoxRygt]}>
                                      <Text style={{ marginLeft: 5 }}>{sig?.message}</Text>
                                    </View>
                                  ) : null}
                                </View>
                              )}
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  ) : null}
                </View>
                {/* {typeof groupMassage?.message !== undefined ? (
                  <View>
                    {groupMassage?.message?.map((emp, n) => {
                      var uuu = moment(emp?.created_at).format('dddd, MMMM D, h:mm A');
                      return (
                        <View key={n}>
                          {emp.from == 'employee' ? (
                            <View>
                              {predate != uuu ? (
                                <Text
                                  style={{
                                    alignSelf: 'center',
                                    fontSize: 12,
                                    padding: 10,
                                  }}
                                >
                                  {' '}
                                  {uuu}
                                </Text>
                              ) : null}
                              <Text style={{ display: 'none' }}>{(predate = uuu)}</Text>
                              {emp.message_type === 'image' ? (
                                <View style={styles.msgBoxRygt22}>
                                  <View style={{ margin: 2 }}>
                                    <Image style={mainStyle.wwImg} source={{ uri: env + emp.message }} />
                                  </View>
                                </View>
                              ) : null}
                              {emp.message_type === 'text' ? (
                                <View style={styles.msgBoxRygt}>
                                  <Text
                                    style={{
                                      color: '#fff',
                                      marginRight: 5,
                                      alignSelf: 'flex-end',
                                    }}
                                  >
                                    {emp?.message}
                                  </Text>
                                </View>
                              ) : null}
                            </View>
                          ) : null}
                        </View>
                      );
                    })}
                  </View>
                ) : null} */}
              </View>
            </Content>
          </Root>
        </ScrollView>
      </View>

      <View style={{ height: 57, width: '100%', backgroundColor: '#fff' }}>
        <View style={styles.bottomView}>
          <View style={styles.textStyle}>
            <View style={{ flexDirection: 'row' }}>
              <View style={styles.cameraIcon}>
                <TouchableOpacity onPress={toggleModal}>
                  <Icon name="camera" color="#b9babf" size={25} />
                </TouchableOpacity>
              </View>
              {/* <View style={styles.emogiIcon}>
            <TouchableOpacity>
              <Entypo name="emoji-happy" color="#b9babf" size={25} />
            </TouchableOpacity>
          </View> */}
              <View
                style={{
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                  marginTop: 4,
                  marginBottom: 5,
                  flex: 1,
                  marginRight: 10,
                }}
              >
                <TextInput value={msg} keyboardType="default" style={styles.msgInput} multiline={true} onChangeText={msg => setMsg(msg)} placeholder="Text Message" />
                <View style={{ position: 'absolute', top: -2, right: 0 }}>
                  <TouchableOpacity onPress={messagePop}>
                    <Feather name="md-arrow-up-circle-sharp" color="#1db762" size={40} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return Platform.OS === 'ios' ? <KeyboardStickyView style={styles.keyboardView}>{mainContent()}</KeyboardStickyView> : mainContent();
};

export default Message;

const styles = StyleSheet.create({
  cameraIcon: {
    padding: 7,
    paddingRight: 15,
    justifyContent: 'center',
    marginTop: 0,
    marginLeft: 10,
  },
  msgBox: {
    backgroundColor: '#c1baba',
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
    padding: 10,
    margin: 10,
    marginRight: 35,
    borderRadius: 25,
    borderBottomLeftRadius: 2,
    marginTop: 0,
  },
  keyboardView: {},
  msgBoxRygt: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    backgroundColor: '#5bc126',
    padding: 10,
    margin: 10,
    marginLeft: 35,
    marginTop: 0,
    borderRadius: 25,
    borderBottomRightRadius: 2,
  },
  msgBoxRygt22: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    width: '50%',
    marginTop: 5,
    marginRight: 15,
    borderWidth: 1,
  },
  msgBoxRygtAdmin: {
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
    width: '50%',
    marginTop: 5,
    marginLeft: 15,
    borderWidth: 1,
  },
  emogiIcon: {
    padding: 0,
    marginLeft: 10,
    marginRight: 10,
    justifyContent: 'center',
    marginTop: 10,
  },
  msgInput: {
    borderWidth: 1,
    color: '#333333',
    borderRadius: 50,
    borderColor: '#bab8b8',
    fontSize: 14,
    paddingLeft: 10,
    paddingTop: 10,
    height: 40,
    flex: 1,
    width: 250,
  },
  bottomView: {
    width: '100%',
    backgroundColor: '#fff',
  },
  textStyle: {
    color: '#fff',
    fontSize: 18,
  },
});
