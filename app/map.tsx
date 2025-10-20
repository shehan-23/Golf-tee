
import { Dimensions, Platform, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <Text style={{ fontSize: 18, color: '#888', textAlign: 'center' }}>
          Map view is not supported on web in this demo.{"\n"}(Use Expo Go or a real device for map features.)
        </Text>
      </View>
    );
  }

  // All map code and requires are inside this block!
  // This ensures Metro never bundles react-native-maps for web.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const MapView = require('react-native-maps').default;
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const Marker = require('react-native-maps').Marker;
  const courses = [
    {
      id: 'royal-colombo',
      name: 'Royal Colombo Golf Club',
      location: 'Colombo',
      latitude: 6.9271,
      longitude: 79.8651,
    },
    {
      id: 'victoria-kandy',
      name: 'Victoria Golf & Country Resort',
      location: 'Kandy/Digana',
      latitude: 7.2936,
      longitude: 80.7558,
    },
    {
      id: 'nuwara-eliya',
      name: 'Nuwara Eliya Golf Club',
      location: 'Nuwara Eliya',
      latitude: 6.9707,
      longitude: 80.7829,
    },
    {
      id: 'eagles-trinco',
      name: 'Eagles’ Golf Links',
      location: 'Trincomalee',
      latitude: 8.5706,
      longitude: 81.2345,
    },
    {
      id: 'eagles-heritage',
      name: 'Eagles’ Heritage Golf Club',
      location: 'Anuradhapura',
      latitude: 8.3114,
      longitude: 80.4037,
    },
    {
      id: 'shangri-hambantota',
      name: 'Shangri-La’s Hambantota Golf Resort & Spa',
      location: 'Hambantota',
      latitude: 6.1248,
      longitude: 81.1185,
    },
    {
      id: 'koggala',
      name: 'Koggala Golf Club',
      location: 'Koggala, near Galle',
      latitude: 5.9935,
      longitude: 80.3209,
    },
    {
      id: 'army-diyatalawa',
      name: 'Army Golf Course',
      location: 'Diyatalawa',
      latitude: 6.8225,
      longitude: 80.9722,
    },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 7.8731,
          longitude: 80.7718,
          latitudeDelta: 4.5,
          longitudeDelta: 4.5,
        }}
        showsUserLocation={true}
        followsUserLocation={true}
      >
        {courses.map(course => (
          <Marker
            key={course.id}
            coordinate={{ latitude: course.latitude, longitude: course.longitude }}
            title={course.name}
            description={course.location}
            pinColor="red"
            onPress={() => {
              const url = Platform.select({
                ios: `maps://app?daddr=${course.latitude},${course.longitude}`,
                android: `geo:0,0?q=${course.latitude},${course.longitude}(${course.name})`,
                default: `https://www.google.com/maps/dir/?api=1&destination=${course.latitude},${course.longitude}`,
              });
              if (url) {
                // Use Linking to open external maps app
                const Linking = require('react-native').Linking;
                Linking.openURL(url);
              }
            }}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: width, height: height },
});
