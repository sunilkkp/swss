/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { View, Text, ScrollView, Image, useWindowDimensions } from 'react-native';
import { homeStyle } from '../style/homeStyle';
import CheckBox from '@react-native-community/checkbox';
import { Content, Thumbnail, Separator, Button, Body, Item, Card } from 'native-base';
import { mainStyle } from '../style/styleSheet';
import { Collapse, CollapseHeader, CollapseBody } from 'accordion-collapse-react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

Icon.loadFont();

const Home = ({ navigation }) => {
  const [toggleYes, setToggleYes] = useState(true);
  const [toggleNo, setToggleNo] = useState(false);
  const windowWidth = useWindowDimensions().width;
  const reportSubmitted = () => {
    navigation.navigate('ReportSubmitted');
  };
  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={homeStyle.container} behavior="padding">
        <View>
          <Image style={{ width: windowWidth, height: 150 }} source={require('../assets/map.png')} />
        </View>
        <Body>
          <Text style={homeStyle.clockStyle}>9:00 AM</Text>
        </Body>
        <View>
          <Content padder>
            <Text>Name</Text>
          </Content>
        </View>
        <View>
          <Collapse style={homeStyle.AcCard} padder>
            <CollapseHeader style={{ paddingLeft: 10, paddingRight: 10 }}>
              <Card style={{ borderRadius: 50 }}>
                <Separator style={{ backgroundColor: '#fff', borderRadius: 50 }}>
                  <Text>Jhon Deo</Text>
                  <View style={homeStyle.homeIcon}>
                    <Icon style={homeStyle.iconStyle} name="chevron-down" color="grey" size={15} />
                  </View>
                </Separator>
              </Card>
            </CollapseHeader>
            <CollapseBody style={homeStyle.tumbItem}>
              <View style={{ width: '25%', alignItems: 'center' }}>
                <Thumbnail source={require('../assets/security-guard-pc3.1.png')} />
              </View>
              <View style={{ width: '60%', fontSize: 15 }}>
                <Text style={{ fontSize: 13 }}>Name : Jhon Deo</Text>
                <Text style={{ fontSize: 13 }}>ID No.: 012 345 78954</Text>
                <Text style={{ fontSize: 13 }}>GPS Coordinates: 41.24'12.2"N</Text>
              </View>
            </CollapseBody>
          </Collapse>
        </View>
        <View>
          <Content padder>
            <Text style={homeStyle.textContent}>Lorem ipsum dolor sit amet, consectetur adipiscing?</Text>
          </Content>
        </View>
        <View>
          <Collapse padder>
            <CollapseHeader style={{ paddingLeft: 10, paddingRight: 10 }}>
              <Card style={homeStyle.cardShadow}>
                <Separator style={{ backgroundColor: '#F8F8F8', borderRadius: 30 }}>
                  <Text style={{ width: 300, paddingBottom: 5 }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</Text>
                  <View style={homeStyle.homeIcon}>
                    <Icon style={homeStyle.iconStyle} name="chevron-down" color="grey" size={15} />
                  </View>
                </Separator>
              </Card>
            </CollapseHeader>
            <CollapseBody style={homeStyle.tumbItem}>
              <View>
                <Content style={homeStyle.splPadding}>
                  <Text style={homeStyle.textContent2}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,</Text>
                </Content>
              </View>
            </CollapseBody>
          </Collapse>
        </View>
        <View>
          <Content padder>
            <Text style={homeStyle.textContent}>Lorem ipsum dolor sit amet, consectetur adipiscing?</Text>
          </Content>
        </View>
        <View style={homeStyle.splPadding}>
          <Card style={homeStyle.cardSShadow}>
            <Content style={homeStyle.splPadding}>
              <Text style={homeStyle.lastContent}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,</Text>
            </Content>
          </Card>
        </View>
        <View>
          <Content padder>
            <Text style={homeStyle.textContent}>Lorem ipsum dolor sit amet, consectetur adipiscing?</Text>
          </Content>
          <View style={homeStyle.tumbItem}>
            <View style={{ width: '25%' }}>
              <Item style={mainStyle.inputBorder}>
                <CheckBox disabled={false} value={toggleYes} onValueChange={yesValue => setToggleYes(yesValue)} style={mainStyle.checkbox} />
                <Text style={mainStyle.chkLabel}>Yes</Text>
              </Item>
            </View>
            <View style={{ width: '50%' }}>
              <Item style={mainStyle.inputBorder}>
                <CheckBox disabled={false} value={toggleNo} onValueChange={noValue => setToggleNo(noValue)} style={mainStyle.checkbox} />
                <Text style={mainStyle.chkLabel}>No</Text>
              </Item>
            </View>
          </View>
        </View>
      </View>
      <View style={mainStyle.container}>
        <Item style={mainStyle.inputBorder}>
          <Button block style={mainStyle.logBtn} onPress={reportSubmitted}>
            <Text style={mainStyle.loginText}>Submit Report</Text>
          </Button>
        </Item>
      </View>
    </ScrollView>
  );
};
export default Home;
