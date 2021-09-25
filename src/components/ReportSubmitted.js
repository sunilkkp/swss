import { Card } from 'native-base';
import React from 'react';
import { View, Text } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { homeStyle } from '../style/homeStyle';
import { mainStyle } from '../style/styleSheet';

const ReportSubmitted = ({ navigation }) => {
  const okReport = () => {
    navigation.navigate('Home');
  };
  return (
    <View style={mainStyle.alertcontainer}>
      <Card style={homeStyle.alertCard}>
        <View>
          <Text style={homeStyle.meinTitle}>Success!</Text>
        </View>
        <View>
          <Text style={homeStyle.subTitle}>Report submitted</Text>
        </View>
        <View>
          <Text style={homeStyle.allTitle}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</Text>
        </View>
        <TouchableOpacity onPress={okReport}>
          <Text style={homeStyle.okAlert}>OK</Text>
        </TouchableOpacity>
      </Card>
    </View>
  );
};

export default ReportSubmitted;
