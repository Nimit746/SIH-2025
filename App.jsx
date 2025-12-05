import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar, LogBox } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './app/store/store';
import { AppProvider, useAppContext } from './app/context/AppContext';
import AppNavigator from './app/navigation/AppNavigator';

// Suppress InteractionManager deprecation warning from React Navigation
// This warning comes from React Navigation's internal code, not our app
// It will be fixed when React Navigation updates to use requestIdleCallback
LogBox.ignoreLogs([
  'InteractionManager has been deprecated',
]);

// Wrapper component to access AppContext for StatusBar theming
const AppWrapper = () => {
  const { isDarkMode, theme } = useAppContext();

  return (
    <>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <AppNavigator />
    </>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppProvider>
        <AppWrapper />
      </AppProvider>
    </Provider>
  );
}

export default App;