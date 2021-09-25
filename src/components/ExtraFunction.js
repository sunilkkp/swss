/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
/* eslint-disable no-alert */
import React from 'React';

const ExtraFuntion = () => {
    const syncCurrentShift = () => {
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
                console.log('locationData => ', locationData);
                if (locationData.status === true) {
                    // JSON.parse(locationData.property.coordinates);
                } else {
                    alert(locationData.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
    };
};

export default ExtraFuntion;
