// GlassCard.tsx
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

type GlassCardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  tint?: 'light' | 'dark' | 'default';
};

const GlassCard = ({ children, style, intensity = 30, tint = 'light' }: GlassCardProps) => (
  <BlurView intensity={intensity} tint={tint} style={[styles.blurContainer, style]}>
    {children}
  </BlurView>
);

const styles = StyleSheet.create({
  blurContainer: {
    width: '100%',
    maxWidth: 400,
    height: 750,
    padding: 13,
    borderRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
});

export default GlassCard;