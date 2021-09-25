/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import { mainStyle } from '../style/styleSheet';
import { useStore, useUpdateStore } from '../services/Store';
import { View, Text } from 'react-native';

const LocationRander = () => {
    const state = useStore();
    const setState = useUpdateStore();
    if (state.preLocationDetact == true) {
        return (
            <View style={{ width: '100%' }}>
                <Text style={mainStyle.mapBorderGreen} />
            </View>
        );
    } else if (state.preLocationDetact == false) {
        return (
            <View style={{ width: '100%' }}>
                <Text style={mainStyle.mapBorderRed} />
            </View>
        );
    } else {
        return (
            <View style={{ width: '100%' }}>
                <Text style={mainStyle.mapBorderBrown} />
            </View>
        );
    }
};
export default LocationRander;
