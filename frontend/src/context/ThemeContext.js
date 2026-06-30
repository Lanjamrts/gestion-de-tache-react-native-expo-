import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { Animated } from 'react-native';
import { darkTheme, lightTheme } from '../theme/colors';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const colors = isDark ? darkTheme : lightTheme;

  const toggleTheme = useCallback(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
    setIsDark((prev) => !prev);
  }, [fadeAnim]);

  return (
    <ThemeContext.Provider value={{ isDark, colors, toggleTheme, fadeAnim }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
