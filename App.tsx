import 'react-native-screens';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { ErrorBoundary } from '@core';
import { NavigationContainer } from '@react-navigation/native';
import { HomeStack as RootStack } from '@navigation';
import store, { persistor } from '@store';
import { ThemeProvider } from '@providers';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ErrorBoundary>
          <ThemeProvider>
            <SafeAreaProvider>
              <NavigationContainer>
                <RootStack />
              </NavigationContainer>
            </SafeAreaProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </PersistGate>
    </Provider>
  );
}

export default App;
