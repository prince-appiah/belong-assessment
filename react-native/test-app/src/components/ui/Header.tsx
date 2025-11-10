import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from 'expo-router';
import { THEME } from '../../constants/theme';

type HeaderProps = {
  title: string;
  showBackButton?: boolean;
};

export const Header = ({ title, showBackButton = false }: HeaderProps) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {showBackButton && (
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
      )}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.background,
  },
  title: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: 'bold',
    color: THEME.colors.text.primary,
  },
  backButton: {
    position: 'absolute',
    left: THEME.spacing.md,
  },
  backButtonText: {
    fontSize: THEME.fonts.sizes.xxl,
    color: THEME.colors.text.primary,
  },
});
