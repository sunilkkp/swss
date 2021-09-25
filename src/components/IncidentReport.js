/* eslint-disable no-shadow */
/* eslint-disable no-alert */
/* eslint-disable eqeqeq */
/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import { Text, View, ScrollView, TextInput, TouchableOpacity, Image, StyleSheet, Alert, Platform, KeyboardAvoidingView } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { Body, Thumbnail, ActionSheet, Root } from 'native-base';
import { homeStyle } from '../style/homeStyle';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Picker } from '@react-native-picker/picker';
import moment from 'moment';
import { useStore, useUpdateStore } from '../services/Store';
import RNPickerSelect from 'react-native-picker-select';
import environment from '../environment';
import MapBOX from './MapBOX';
import ApiService from '../hooks/ApiService';
import { SkypeIndicator, UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';

Icon.loadFont();

const IncidentReport = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const [description, setDescription] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const [policeReport, setPoliceReport] = useState('');
  const [imageArray, setImageArray] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isMainLoding, setIsMainLoding] = useState(false);
  const [policeNumber, setPoliceNumber] = useState('');
  const [selectedValue, setSelectedValue] = useState('');
  const [singleLocation, setSingleLocation] = useState('');
  const [buttonVisible, setButtonVisible] = useState('CLOCKIN');
  const [listData, setListData] = useState([]);
  const clearState = () => {
    setPoliceNumber('');
    setPoliceReport('');
    setDescription('');
    setImageArray([]);
  };

  const submitReport = () => {
    if (description !== '') {
      setIsLoading(true);
      ApiService.post(
        'addreport',
        {
          employee_id: state?.userData?.id,
          report_type_id: 2,
          description: description,
          report_subtype_id: selectedValue,
          range: 0,
          police_report: policeReport,
          police_number: policeNumber,
          report_image: imageArray,
        },
        state.access_token,
      )
        .then(resadd => {
          console.log(resadd, 'resadd');
          if (resadd.data.status == true) {
            clearState();
            Alert.alert('Incident Report', resadd.data.message, [
              {
                text: 'OK',
                onPress: () => navigation.navigate('Logs'),
              },
            ]);
            setIsLoading(false);
          } else {
            alert(resadd.data.message);
            setIsLoading(false);
          }
        })
        .catch(error => {
          console.error(error);
          setIsLoading(false);
        });
    }
    if (description !== '') {
      setDescriptionError('');
    } else {
      setDescriptionError('Field is required*');
    }
  };

  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  useEffect(() => {
    /*========= Get Api Data List ========== */
    function getListDtat() {
      setIsMainLoding(true);
      fetch(environment.url + 'allsubtype', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + state.access_token,
        },
      })
        .then(response => response.json())
        .then(response => {
          if (response.status == true) {
            setListData(response.data);
            setIsMainLoding(false);
          } else {
            alert('No record found');
          }
        })
        .catch(error => {
          console.log(error);
          setIsMainLoding(false);
        });
    }

    const getLocation = () => {
      setIsMainLoding(true);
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
            setSingleLocation(locationData.property);
            setIsMainLoding(false);
          } else {
            alert(locationData.message);
            setIsMainLoding(false);
          }
        })
        .catch(error => {
          console.error(error);
          setIsMainLoding(false);
        });
    };

    /*========= End Api Data =============== */
    if (typeof userData !== 'undefined' || state.userData != null) {
      if (counter.count < 1) {
        getListDtat();
        getLocation();
        setCount({ count: 1 });
      }
    }
  }, [counter.count, state.access_token, state.userData]);

  const closeId = i => {
    var checked = imageArray;
    checked.splice(i, 1);
    const newData = checked.map((item, i) => {
      return item;
    });
    setImageArray(newData);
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

  /* ============= Add Image Funtionality ============ */
  const toggleModal = () => {
    const BUTTONS = ['Take Photo', 'Cancel'];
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
            break;
          // case 1:
          //   openGallery();
          //   break;
          default:
            break;
        }
      },
    );
  };

  const uploadPic = images => {
    try {
      setImageArray(images);
      if (Array.isArray(images)) {
        images.forEach(photo => {
          console.log(photo, 'photo');
        });
      }
    } catch (e) {
      console.log(e);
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

  /*============  End Image Funtionality ============ */

  const mainContent = () => (
    <View style={{ width: '100%' }}>
      <ScrollView style={{ backgroundColor: '#fff' }}>
        <Root>
          <View style={mainStyle.container} behavior="padding">
            {isMainLoding ? (
              <View style={mainStyle.indcontainer}>
                <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
                  <View>
                    <UIActivityIndicator animating={true} size={45} color={'#302369'} />
                  </View>
                </OrientationLoadingOverlay>
              </View>
            ) : null}
            <MapBOX />
            {state?.shift?.record?.status != false ? (
              <Body>
                <View style={{ padding: 10 }}>
                  <Text style={[homeStyle.clockStyle]}>{moment().format('hh:mm A')}</Text>
                </View>
              </Body>
            ) : (
              <View style={{ padding: 15 }}>
                <Text>{state?.shift?.record?.message}</Text>
              </View>
            )}
            {state?.shift?.record?.status != false ? (
              <View style={[mainStyle.setText, { paddingTop: 0 }]}>
                <View style={[homeStyle.tumbItem]}>
                  <View style={{ width: '25%', alignItems: 'center', marginTop: 10 }}>
                    <Thumbnail source={require('../assets/security-guard-pc3.1.png')} />
                  </View>
                  <View style={{ fontSize: 15, marginTop: 10 }}>
                    <Text
                      style={{
                        fontSize: 11,
                      }}
                    >
                      {state.userData?.firstname} {state.userData?.lastname}
                    </Text>
                    <Text
                      style={{
                        fontSize: 11,
                        width: '45%',
                      }}
                    >
                      Location: {singleLocation?.address}
                    </Text>
                  </View>
                </View>
                <View style={{ marginTop: 5 }}>
                  <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Select type of incident</Text>
                  {Platform.OS === 'ios' ? (
                    <View style={{ paddingHorizontal: 20 }}>
                      <View style={styles.inputAndroid}>
                        <RNPickerSelect
                          onValueChange={itemValue => setSelectedValue(itemValue)}
                          items={listData.map((value, i) => {
                            return { label: value?.report_type_name, value: value?.id };
                          })}
                        />
                      </View>
                    </View>
                  ) : null}
                  {Platform.OS === 'android' ? (
                    <View style={{ paddingHorizontal: 20 }}>
                      <View
                        style={{
                          borderWidth: 1,
                          borderColor: '#B1B1B1',
                          borderRadius: 5,
                        }}
                      >
                        <Picker selectedValue={selectedValue} onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}>
                          {listData.map((value, index) => {
                            return <Picker.Item key={index} label={value?.report_type_name} value={value?.id} />;
                          })}
                        </Picker>
                      </View>
                    </View>
                  ) : null}
                </View>
                <View style={{ marginTop: 5 }}>
                  <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Police Number(Optional)</Text>
                  <View style={{ padding: 20, paddingTop: 5, paddingBottom: 10 }}>
                    <TextInput style={[mainStyle.inptText, { paddingBottom: 10 }]} value={policeNumber} onChangeText={policeNumber => setPoliceNumber(policeNumber)} />
                  </View>
                  <View>
                    <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Police Report Number(Optional)</Text>
                    <View style={{ padding: 20, paddingTop: 5 }}>
                      <TextInput style={[mainStyle.inptText, { paddingBottom: 10 }]} value={policeReport} onChangeText={policeReport => setPoliceReport(policeReport)} />
                    </View>
                  </View>
                </View>
                <View style={{ padding: 20, paddingTop: 10 }}>
                  <View style={mainStyle.bdrStyle}>
                    <Icon style={[homeStyle.iconStyle, { marginRight: 5, marginTop: 2 }]} name="camera" color="#302369" size={15} />
                    <TouchableOpacity onPress={toggleModal}>
                      <Text>Attach Image(Optional)</Text>
                    </TouchableOpacity>
                  </View>
                  {imageArray?.map((item, i) => {
                    return (
                      <View key={i}>
                        <View style={styles.msgBoxRygt22}>
                          <View style={{ margin: 2, width: '99%' }}>
                            <Image style={[mainStyle.wwImg, { height: 150 }]} source={{ uri: item.uri }} />
                          </View>
                        </View>
                        <TouchableOpacity onPress={() => closeId(i)} style={styles.closIcon}>
                          <Icon name="close" color="#302369" size={20} />
                        </TouchableOpacity>
                      </View>
                    );
                  })}
                </View>
                <View>
                  <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Incident Summary</Text>
                  <View style={{ padding: 20, paddingTop: 2, paddingBottom: 10 }}>
                    <TextInput placeholder="Type report summary here" style={mainStyle.inptText} value={description} multiline={true} numberOfLines={5} maxLength={5000} onChangeText={description => setDescription(description)} onChange={() => setDescriptionError('')} />
                    {descriptionError ? (
                      <View style={{ margin: 3 }}>
                        <Text style={{ color: 'red' }}>{descriptionError}</Text>
                      </View>
                    ) : null}
                  </View>
                  <View style={{ padding: 20, paddingTop: 0 }}>
                    {buttonVisible !== 'CLOCKOUT' ? (
                      <TouchableOpacity disabled={true} style={[mainStyle.confirmButton, { backgroundColor: '#333333' }]} onPress={submitReport}>
                        <Text
                          style={{
                            fontSize: 15,
                            fontWeight: '600',
                            color: '#ada8a8',
                          }}
                        >
                          Submit Report
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity style={mainStyle.confirmButton} onPress={submitReport}>
                        {isLoading ? (
                          <SkypeIndicator size={25} animating={true} isLoading={isLoading} color={'#fff'} />
                        ) : (
                          <Text
                            style={{
                              fontSize: 15,
                              fontWeight: '600',
                              color: 'white',
                            }}
                          >
                            Submit Report
                          </Text>
                        )}
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>
            ) : null}
          </View>
        </Root>
      </ScrollView>
    </View>
  );

  return Platform.OS == 'ios' ? <KeyboardAvoidingView behavior="position">{mainContent()}</KeyboardAvoidingView> : mainContent();
};

export default IncidentReport;

const styles = StyleSheet.create({
  msgBoxRygt22: {
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
    width: '100%',
    marginTop: 5,
    marginRight: 15,
    borderWidth: 1,
  },
  keyboardView: {},
  closIcon: {
    position: 'absolute',
    right: 0,
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
    padding: 5,
    paddingHorizontal: 10,
  },
  inputAndroid: {
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
    marginVertical: 10,
    color: 'black',
    padding: 12,
  },
});
