/* eslint-disable no-shadow */
/* eslint-disable eqeqeq */
/* eslint-disable no-alert */
/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import { Text, View, ScrollView, RefreshControl, useWindowDimensions, TouchableOpacity, TextInput, StyleSheet, Image, Alert, Platform } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { mainStyle } from '../style/styleSheet';
import { homeStyle } from '../style/homeStyle';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Body, ActionSheet, Root } from 'native-base';
import { Picker } from '@react-native-picker/picker';
import { launchCamera } from 'react-native-image-picker';
import { SkypeIndicator } from 'react-native-indicators';
import { UIActivityIndicator } from 'react-native-indicators';
import OrientationLoadingOverlay from 'react-native-orientation-loading-overlay';
import moment from 'moment';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';
import ApiService from '../hooks/ApiService';
import MapBOX from './MapBOX';
import { KeyboardAvoidingView } from 'react-native';
import { useGeoPosition, useUpdateGeoPosition } from '../services/GeoPosition';

Icon.loadFont();
const wait = timeout => {
  return new Promise(resolve => setTimeout(resolve, timeout));
};

const ParkingTicket = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const geoPosition = useGeoPosition();
  const [currentposition, setCurrentposition] = useState(geoPosition);
  const windowWidth = useWindowDimensions().width;
  const [imageArray, setImageArray] = useState([]);
  const [selectedValue, setSelectedValue] = useState('');
  const [selectedLocationValue, setSelectedLocationValue] = useState('');
  const [description, setDescription] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const [selectedTypeValue, setSelectedTypeValue] = useState('');
  const [selectedMakeValue, setSelectedMakeValue] = useState('');
  const [selectedModalValue, setSelectedModalValue] = useState('');
  const [colorVicale, setColorVicale] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [licensePlateError, setLicensePlateError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingBtn, setIsLoadingBtn] = useState(false);
  const [vehicleType, setVehicleType] = useState([]);
  const [clients, setClients] = useState([]);
  const [locations, setLocations] = useState([]);
  const [vehicleMakes, setVehicleMakes] = useState([]);
  const [vehicleModals, setVehicleModals] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [buttonVisible, setButtonVisible] = useState('CLOCKIN');

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    wait(2000).then(() => setRefreshing(false));
  }, []);

  const clearState = () => {
    setColorVicale('');
    setLicensePlate('');
    setDescription('');
    setImageArray([]);
  };

  const closeId = i => {
    var checked = imageArray;
    checked.splice(i, 1);
    const newData = checked.map((item, i) => {
      return item;
    });
    setImageArray(newData);
  };
  /* ============= Post Data =========== */
  const submitParkingTicket = () => {
    if (description !== '' && licensePlate !== '') {
      setIsLoadingBtn(true);
      ApiService.post(
        'addticket',
        {
          employee_id: state.userData.id,
          client_id: selectedValue,
          parking_location: selectedLocationValue,
          vehicle_image: imageArray,
          vehicle_type: selectedTypeValue,
          vehicle_make: selectedMakeValue,
          vehicle_model: selectedModalValue,
          licence_plate: licensePlate,
          color: colorVicale,
          description: description,
        },
        state.access_token,
      )
        .then(resparking => {
          console.log('resparking', resparking);
          if (resparking.data.status == true) {
            Alert.alert('Create parking', resparking.data.message, [
              {
                text: 'OK',
                onPress: () => navigation.navigate('ParkingTicketList'),
              },
            ]);
            setIsLoadingBtn(false);
            clearState();
          } else if (resparking.data.status == false) {
            alert(resparking.data.message);
            setIsLoadingBtn(false);
            clearState();
          } else {
            alert('Something went wrong');
          }
        })
        .catch(error => {
          console.error(error);
          setIsLoadingBtn(false);
        });
    }
    if (description !== '') {
      setDescriptionError('');
    } else {
      setDescriptionError('Field is required*');
    }
    if (licensePlate !== '') {
      setLicensePlateError('');
    } else {
      setLicensePlateError('Field is required*');
    }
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

  /* ============= End post ============ */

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

  // const openGallery = () => {
  //   launchImageLibrary(
  //     {
  //       maxWidth: 1024,
  //       maxHeight: 1024,
  //       includeBase64: true,
  //       mediaType: 'photo',
  //       multiple: true
  //     },
  //     function (response) {
  //       uploadPic(response.assets);
  //     },
  //   );
  // };

  /*============  End Image Funtionality ============ */

  /* ============= Call api ================== */
  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  /* ============== Call Get Api Data ========= */
  useEffect(() => {
    let isMounted = true;
    const getLocation = () => {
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
          console.log('Location => ', locationData);
          if (locationData.status == true) {
            setLocations(locationData);
            setIsLoading(false);
          } else {
            console.log(locationData.message);
          }
        })
        .catch(error => {
          console.error(error);
          setIsLoading(false);
        });
    };

    function getAllData() {
      fetch(environment.url + 'ticketInfo', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + state.access_token,
        },
      })
        .then(response => response.json())
        .then(response => {
          if (isMounted) {
            if (response.status == true) {
              setIsLoading(false);
              setVehicleType(response.data.vehicle_type);
              setClients(response.data.client);
              setVehicleMakes(response.data.vehicle_make);
              setVehicleModals(response.data.vehicle_model);
            } else {
              alert(response.message);
            }
          }
        })
        .catch(error => {
          console.log(error);
        });
      return () => (isMounted = false);
    }
    /* ============= End get api ========== */

    if (typeof state.userData !== 'undefined' || state.userData != null) {
      if (counter.count < 1) {
        getAllData();
        getLocation();
        setCount({ count: 1 });
      }
    }
  }, [counter.count, currentposition, state.access_token, state.userData]);

  /* ============= End Api  ================== */

  const mainContent = () => (
    <View style={{ width: '100%' }}>
      <ScrollView style={{ backgroundColor: '#fff' }} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        <Root>
          <View style={mainStyle.container} behavior="padding">
            {isLoading ? (
              <View style={mainStyle.indcontainer}>
                <OrientationLoadingOverlay visible={true} color="#302369" message="Loading..." indicatorSize="large" messageFontSize={18}>
                  <View>
                    <UIActivityIndicator animating={true} size={45} color={'#302369'} />
                  </View>
                </OrientationLoadingOverlay>
              </View>
            ) : null}
            <MapBOX />
            <Body>
              <View style={{ padding: 10 }}>
                <Text style={homeStyle.clockStyle}>{moment().format('hh:mm A')}</Text>
              </View>
            </Body>
            <View style={[mainStyle.setText, { paddingTop: 0 }]}>
              <View style={{ marginTop: 5 }}>
                <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Client</Text>
                {Platform.OS === 'ios' ? (
                  <View style={{ paddingHorizontal: 20 }}>
                    <View style={styles.inputAndroid}>
                      <RNPickerSelect
                        onValueChange={itemValue => setSelectedValue(itemValue)}
                        items={clients.map((client, i) => {
                          return { label: client?.clientname, value: client?.id };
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
                        borderRadius: 25,
                        paddingLeft: 10,
                      }}
                    >
                      <Picker selectedValue={selectedValue} onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}>
                        {clients.map((client, i) => {
                          return <Picker.Item key={i} label={client?.clientname} value={client?.id} />;
                        })}
                      </Picker>
                    </View>
                  </View>
                ) : null}
              </View>
              {locations?.status == true ? (
                <View style={{ marginTop: 5 }}>
                  <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Location</Text>
                  {Platform.OS === 'ios' ? (
                    <View style={{ paddingHorizontal: 20 }}>
                      <View style={styles.inputAndroid}>
                        <RNPickerSelect onValueChange={itemValue => setSelectedLocationValue(itemValue)} items={[{ label: locations?.property?.address, value: locations?.property?.address }]} />
                      </View>
                    </View>
                  ) : null}
                  {Platform.OS === 'android' ? (
                    <View style={{ paddingHorizontal: 20 }}>
                      <View
                        style={{
                          borderWidth: 1,
                          borderColor: '#B1B1B1',
                          borderRadius: 25,
                          paddingLeft: 10,
                        }}
                      >
                        <Picker selectedValue={selectedLocationValue} onValueChange={(itemValue, itemIndex) => setSelectedLocationValue(itemValue)}>
                          <Picker.Item label={locations?.property?.address} value={locations?.property?.address} />
                        </Picker>
                      </View>
                    </View>
                  ) : null}
                </View>
              ) : null}
              <View style={{ marginTop: 5 }}>
                <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Vehicle Type</Text>
                {Platform.OS === 'ios' ? (
                  <View style={{ paddingHorizontal: 20 }}>
                    <View style={styles.inputAndroid}>
                      <RNPickerSelect
                        onValueChange={itemValue => setSelectedTypeValue(itemValue)}
                        items={vehicleType.map((type, i) => {
                          return { label: type?.vehicle_type_name, value: type?.id };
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
                        borderRadius: 25,
                        paddingLeft: 10,
                      }}
                    >
                      <Picker selectedValue={selectedTypeValue} onValueChange={(itemValue, itemIndex) => setSelectedTypeValue(itemValue)}>
                        {vehicleType.map((type, index) => {
                          return <Picker.Item key={index} label={type?.vehicle_type_name} value={type?.id} />;
                        })}
                      </Picker>
                    </View>
                  </View>
                ) : null}
              </View>
              <View style={{ marginTop: 5 }}>
                <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}> Make </Text>
                {Platform.OS === 'ios' ? (
                  <View style={{ paddingHorizontal: 20 }}>
                    <View style={styles.inputAndroid}>
                      <RNPickerSelect
                        onValueChange={itemValue => setSelectedMakeValue(itemValue)}
                        items={vehicleMakes.map((make, i) => {
                          return { label: make?.vehicle_make_name, value: make?.id };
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
                        borderRadius: 25,
                        paddingLeft: 10,
                      }}
                    >
                      <Picker selectedValue={selectedMakeValue} onValueChange={(itemValue, itemIndex) => setSelectedMakeValue(itemValue)}>
                        {vehicleMakes.map((make, i) => {
                          return <Picker.Item key={i} label={make?.vehicle_make_name} value={make?.id} />;
                        })}
                      </Picker>
                    </View>
                  </View>
                ) : null}
              </View>
              <View style={{ marginTop: 5 }}>
                <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Model</Text>
                {Platform.OS === 'ios' ? (
                  <View style={{ paddingHorizontal: 20 }}>
                    <View style={styles.inputAndroid}>
                      <RNPickerSelect
                        onValueChange={itemValue => setSelectedModalValue(itemValue)}
                        items={vehicleModals.map((modal, i) => {
                          return { label: modal?.vehicle_model_name, value: modal?.id };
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
                        borderRadius: 25,
                        paddingLeft: 10,
                      }}
                    >
                      <Picker selectedValue={selectedModalValue} onValueChange={(itemValue, itemIndex) => setSelectedModalValue(itemValue)}>
                        {vehicleModals.map((modal, i) => {
                          return <Picker.Item key={i} label={modal?.vehicle_model_name} value={modal?.id} />;
                        })}
                      </Picker>
                    </View>
                  </View>
                ) : null}
              </View>
              <View>
                <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Color</Text>
                <View style={{ padding: 20, paddingTop: 5 }}>
                  <TextInput style={[mainStyle.inptText, { paddingBottom: 13, borderRadius: 10 }]} value={colorVicale} onChangeText={colorVicale => setColorVicale(colorVicale)} />
                </View>
              </View>
              <View>
                <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>License Plate</Text>
                <View style={{ padding: 20, paddingTop: 5 }}>
                  <TextInput style={[mainStyle.inptText, { paddingBottom: 13, borderRadius: 10 }]} value={licensePlate} onChangeText={licensePlate => setLicensePlate(licensePlate)} onChange={() => setLicensePlateError('')} />
                  {licensePlateError ? (
                    <View style={{ margin: 3 }}>
                      <Text style={{ color: 'red' }}>{licensePlateError}</Text>
                    </View>
                  ) : null}
                </View>
              </View>
              <View>
                <Text style={[homeStyle.textContent, { paddingLeft: 20 }]}>Description</Text>
                <View style={{ padding: 20, paddingTop: 2, paddingBottom: 10 }}>
                  <TextInput placeholder="Type here(max 300)" style={mainStyle.inptText} value={description} multiline={true} numberOfLines={4} maxLength={2000} onChangeText={description => setDescription(description)} onChange={() => setDescriptionError('')} />
                  {descriptionError ? (
                    <View style={{ margin: 3 }}>
                      <Text style={{ color: 'red' }}>{descriptionError}</Text>
                    </View>
                  ) : null}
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
              <View style={{ padding: 20, paddingTop: 10 }}>
                {buttonVisible !== 'CLOCKOUT' ? (
                  <TouchableOpacity onPress={submitParkingTicket} style={[mainStyle.confirmButton, { backgroundColor: '#333333' }]}>
                    {isLoadingBtn ? (
                      <SkypeIndicator size={25} animating={true} isLoading={isLoading} color={'#fff'} />
                    ) : (
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: '600',
                          color: '#ada8a8',
                        }}
                      >
                        Submit Parking Ticket
                      </Text>
                    )}
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity onPress={submitParkingTicket} style={mainStyle.confirmButton}>
                    {isLoadingBtn ? (
                      <SkypeIndicator size={25} animating={true} isLoading={isLoading} color={'#fff'} />
                    ) : (
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: '600',
                          color: 'white',
                        }}
                      >
                        Submit Parking Ticket
                      </Text>
                    )}
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </Root>
      </ScrollView>
    </View>
  );
  return Platform.OS === 'ios' ? (
    // <KeyboardStickyView style={styles.keyboardView}>
    <KeyboardAvoidingView behavior="position">{mainContent()}</KeyboardAvoidingView>
  ) : (
    // </KeyboardStickyView>
    mainContent()
  );
};

export default ParkingTicket;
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
  scrollView: {
    flex: 1,
    backgroundColor: 'pink',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
