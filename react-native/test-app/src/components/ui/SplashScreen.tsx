import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { THEME } from '../../constants/theme';

export const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🎵</Text>
      <ActivityIndicator size="large" color={THEME.colors.primary} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: THEME.colors.background,
  },
  logo: {
    fontSize: 100,
    marginBottom: THEME.spacing.xl,
  },
});
