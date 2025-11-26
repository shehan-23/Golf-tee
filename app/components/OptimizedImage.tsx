import { useRef, useState } from 'react';
import { Animated, ImageProps, ImageSourcePropType, ImageStyle, StyleProp } from 'react-native';

type Props = {
  source: ImageSourcePropType;
  placeholder?: ImageSourcePropType;
  style?: StyleProp<ImageStyle>;
  resizeMode?: ImageProps['resizeMode'];
};

export default function OptimizedImage({ source, placeholder, style, resizeMode }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const [loaded, setLoaded] = useState(false);

  const onLoad = () => {
    setLoaded(true);
    Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  };

  return (
    <>
      {placeholder && !loaded && (
        <Animated.Image
          source={placeholder}
          style={style as any}
          resizeMode={resizeMode}
          blurRadius={2}
        />
      )}

      <Animated.Image
        source={source}
        style={[style as any, { position: placeholder ? 'absolute' : 'relative', opacity }]}
        onLoad={onLoad}
        resizeMode={resizeMode}
      />
    </>
  );
}
