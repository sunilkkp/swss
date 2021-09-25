/* eslint-disable no-alert */
/* eslint-disable react-native/no-inline-styles */
import { Button } from 'native-base';
import React, { useState } from 'react';
import { ScrollView, View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import Modal from 'react-native-modal';

const SecurityReports = ({ navigation }) => {
  const [isModalVisible, setModalVisible] = useState(false);

  const reportSend = () => {
    navigation.navigate('Home');
  };
  const dtaSubmit = () => {
    alert('Data Submit');
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container} behavior="padding">
        <Modal isVisible={isModalVisible} swipeDirection="left">
          <View style={mainStyle.innerContainerModal}>
            <Text style={mainStyle.heading2}>Security Tour Log</Text>
            <View style={mainStyle.labelWithInput}>
              <Text style={{ color: '#aab0b7', marginBottom: 7 }}>Discription</Text>
              <TextInput
                placeholder="Add discriptions…"
                multiline={true}
                style={{
                  borderWidth: 1,
                  borderColor: '#2b214f',
                  padding: 10,
                  borderRadius: 5,
                }}
              />
              <View style={{ marginTop: 7 }}>
                <TouchableOpacity style={mainStyle.confirmButton} onPress={dtaSubmit}>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>Submit</Text>
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: 20 }}>
                <TouchableOpacity onPress={toggleModal}>
                  <Text
                    style={{
                      color: '#EB5555',
                      fontSize: 18,
                      alignSelf: 'center',
                    }}
                  >
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        <View>
          <Button block style={mainStyle.tourReportsBtn} onPress={toggleModal}>
            <View>
              <Image style={{ width: 20, position: 'relative' }} source={require('../assets/2334753-200.png')} />
            </View>
            <Text style={mainStyle.checkText}> Security Tour log</Text>
          </Button>
        </View>
        <View>
          <Button block style={mainStyle.incidentReportsBtn}>
            <View>
              <Image style={{ width: 20, position: 'relative' }} source={require('../assets/1574079-200.png')} />
            </View>
            <Text style={mainStyle.checkText}> Incident Report</Text>
          </Button>
        </View>
        <View>
          <Button block style={mainStyle.incidentReportsBtn}>
            <View>
              <Image style={{ width: 20, position: 'relative' }} source={require('../assets/2829065-200.png')} />
            </View>
            <Text style={mainStyle.checkText}> Vehicle Report</Text>
          </Button>
        </View>
        <View>
          <Button block style={mainStyle.maitananceReportsBtn} onPress={reportSend}>
            <View>
              <Image style={{ width: 20, position: 'relative' }} source={require('../assets/1075989-200.png')} />
            </View>
            <Text style={mainStyle.mainText}> Maintenance Report</Text>
          </Button>
        </View>
        <View>
          <Button block style={mainStyle.incidentReportsBtn}>
            <View>
              <Text style={{ color: '#302369' }}>O O O </Text>
            </View>
            <Text style={mainStyle.checkText}> Other Report</Text>
          </Button>
        </View>
        <View>
          <Button block style={mainStyle.incidentReportsBtn}>
            <View>
              <Text style={{ color: '#302369' }}>O O O </Text>
            </View>
            <Text style={mainStyle.checkText}> Other Report</Text>
          </Button>
        </View>
        <View>
          <Button block style={mainStyle.incidentReportsBtn}>
            <View>
              <Text style={{ color: '#302369' }}>O O O </Text>
            </View>
            <Text style={mainStyle.checkText}> Other Report</Text>
          </Button>
        </View>
        <View>
          <Button block style={mainStyle.incidentReportsBtn}>
            <View>
              <Text style={{ color: '#302369' }}>O O O </Text>
            </View>
            <Text style={mainStyle.checkText}> Other Report</Text>
          </Button>
        </View>
        <View>
          <Button block style={mainStyle.incidentReportsBtn}>
            <View>
              <Text style={{ color: '#302369' }}>O O O </Text>
            </View>
            <Text style={mainStyle.checkText}> Other Report</Text>
          </Button>
        </View>
        <View style={{ marginBottom: 15 }}>
          <Button block style={mainStyle.incidentReportsBtn}>
            <View>
              <Text style={{ color: '#302369' }}>O O O </Text>
            </View>
            <Text style={mainStyle.checkText}> Other Report</Text>
          </Button>
        </View>
      </View>
    </ScrollView>
  );
};

export default SecurityReports;
