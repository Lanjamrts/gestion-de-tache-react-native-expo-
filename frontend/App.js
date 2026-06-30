import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { TaskProvider } from './src/context/TaskContext';
import AppNavigator from './src/navigation/AppNavigator';

const AppContent = () => {
  const { colors } = useTheme();

  return (
    <>
      <StatusBar style={colors.statusBar} />
      <NavigationContainer
        theme={{
          dark: colors.statusBar === 'light',
          colors: {
            primary: colors.primary,
            background: colors.background,
            card: colors.headerBg,
            text: colors.text,
            border: colors.border,
            notification: colors.primary,
          },
        }}
      >
        <TaskProvider>
          <AppNavigator />
        </TaskProvider>
      </NavigationContainer>
    </>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
