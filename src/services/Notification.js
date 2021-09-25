/* eslint-disable no-unused-vars */
import OneSignal from 'react-native-onesignal';
// const getPalyerId = () => {
//   OneSignal.setAppId('04ad3658-d35a-4910-bdd0-2d53a56207e2', {
//     kOSSettingsKeyAutoPrompt: false,
//     kOSSettingsKeyInAppLaunchURL: false,
//     kOSSettingsKeyInFocusDisplayOption: 2,
//   });
//   OneSignal.getDeviceState().then(_state => {
//     if (_state !== 'undefined' || _state != null) {
//       var userId = state.userId;
//       playerIdUpdate(userId);
//     }
//   });
// };

// const playerIdUpdate = palyerIds => {
//   state.access_token.then(token => {
//     fetch(environment.url + 'playerid', {
//       method: 'POST',
//       headers: {
//         Accept: 'application/json',
//         'Content-Type': 'application/json',
//         Authorization: 'Bearer ' + token,
//       },
//       body: JSON.stringify({
//         employee_id: state.userData.id,
//         player_id: palyerIds,
//       }),
//     })
//       .then(response => response.json())
//       .then(palyer => {
//         if (isMounted) {
//           if (palyer.status === true) {
//             console.log(palyer, ' check');
//           }
//         }
//       })
//       .catch(error => {
//         console.error(error);
//       });
//     return () => (isMounted = false);
//   });
// };
