import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  return (
    <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
      <Text style={{ fontSize: 18, color: '#888', textAlign: 'center' }}>
        Map view isn’t available on web in this project.
        {'\n'}Please run on a device or simulator to use map features.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, width, height },
});
