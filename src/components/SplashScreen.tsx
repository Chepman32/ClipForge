/**
 * ClipForge Splash Screen
 * Physics-based particle animation using Skia
 */

import React, {useEffect} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {Canvas, Circle, useValue, runTiming} from '@shopify/react-native-skia';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
} from 'react-native-reanimated';
import {theme} from '@theme';
import {createParticleBurst, updateParticle, type Particle} from '@utils/skia';

const {width, height} = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onFinish}) => {
  const opacity = useSharedValue(1);
  const [particles, setParticles] = React.useState<Particle[]>([]);

  useEffect(() => {
    // Create particle burst
    const burst = createParticleBurst(width / 2, height / 2, 60, [
      theme.colors.primary[600],
      theme.colors.primary[400],
      theme.colors.primary[800],
    ]);
    setParticles(burst);

    // Animate particles
    const interval = setInterval(() => {
      setParticles(prevParticles =>
        prevParticles
          .map(p => updateParticle(p, 0.016))
          .filter(p => p.life > 0),
      );
    }, 16);

    // Fade out after animation
    setTimeout(() => {
      opacity.value = withTiming(0, {duration: 500}, () => {
        onFinish();
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Canvas style={styles.canvas}>
        {particles.map((particle, index) => (
          <Circle
            key={index}
            cx={particle.x}
            cy={particle.y}
            r={particle.radius}
            color={particle.color}
            opacity={particle.life}
          />
        ))}
      </Canvas>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.neutral[1000],
    justifyContent: 'center',
    alignItems: 'center',
  },
  canvas: {
    flex: 1,
    width,
    height,
  },
});
