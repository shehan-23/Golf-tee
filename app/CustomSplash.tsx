import { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';

const DOTS = 5;
const DOT_SIZE = 12;
const DOT_COLOR = '#00C853';
const DOT_SPACING = 18;

export default function CustomSplash() {
  // Create animated values for each dot
  const animations = useRef(
    Array.from({ length: DOTS }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Animate each dot in a loop
    const createAnimation = (dotIdx: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(dotIdx * 120),
          Animated.timing(animations[dotIdx], {
            toValue: 1,
            duration: 400,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(animations[dotIdx], {
            toValue: 0,
            duration: 400,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );
    const loops = animations.map((_, i) => createAnimation(i));
    Animated.stagger(120, loops).start();
    // Cleanup
    return () => animations.forEach(anim => anim.stopAnimation());
  }, [animations]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/icon.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={styles.dotsRow}>
        {animations.map((anim, i) => (
          <Animated.View
            key={i}
            style={[
              styles.dot,
              {
                opacity: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.4, 1],
                }),
                transform: [
                  {
                    scale: anim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 1.5],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 80,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: DOT_COLOR,
    marginHorizontal: DOT_SPACING / 2,
  },
});