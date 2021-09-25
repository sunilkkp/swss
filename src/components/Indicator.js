import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';

const Indicator = () => {
  const [isLoadingss, setIsLoadingss] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoadingss(false);
    }, 2000);
  }, []);
  if (isLoadingss) {
    return (
      <View style={styles.activityIndicatorStyle}>
        <ActivityIndicator color="green" size="large" />
      </View>
    );
  }
  return { isLoadingss, setIsLoadingss };
};

export default Indicator;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5FCFF',
    flex: 1,
  },
  activityIndicatorStyle: {
    flex: 1,
    position: 'absolute',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: 'auto',
    marginBottom: 'auto',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
});
