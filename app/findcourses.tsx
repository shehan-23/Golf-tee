import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { memo } from 'react';
import { Dimensions, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GOLF_COURSES } from '../constants/golfCourses';
import OptimizedImage from './components/OptimizedImage';
const placeholder = require('../assets/images/react-logo.png');
const { width, height } = Dimensions.get('window');
const TOP_PADDING = Math.round(Math.min(110, Math.max(60, height * 0.11)));

export default function FindCoursesScreen() {
  const router = useRouter();

  // Function to check if a course is currently open
  const isCourseFallsOpen = (openTime: string, closeTime: string): boolean => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTimeInMinutes = currentHour * 60 + currentMinute;

    const [openHour, openMinute] = openTime.split(':').map(Number);
    const openTimeInMinutes = openHour * 60 + openMinute;

    const [closeHour, closeMinute] = closeTime.split(':').map(Number);
    const closeTimeInMinutes = closeHour * 60 + closeMinute;

    return currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes;
  };

  return (
    <View style={styles.container}>
      {/* Top green curve */}
      <LinearGradient
        colors={["#2ec25fff", "#0F7C6D"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          width: width * 1.2,
          height: 220,
          borderBottomRightRadius: 220,
          borderBottomLeftRadius: 0,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          position: 'absolute',
          left: -width * 0.1,
          top: 0,
        }}
      />
      <LinearGradient
        colors={["#2ec25fff", "#0F7C6D"]}
        start={{ x: 1, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={{
          width: width * 0.7,
          height: 120,
          borderTopLeftRadius: 120,
          borderBottomRightRadius: 0,
          borderTopRightRadius: 0,
          borderBottomLeftRadius: 0,
          position: 'absolute',
          right: 0,
          bottom: 0,
        }}
      />
      {/* White rounded overlay for bottom right corner */}


      {/* Floating back button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.7}
      >
        <View style={styles.backCircle}>
          <Ionicons name="arrow-back" size={24} color="#34C759" />
        </View>
      </TouchableOpacity>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
  <View style={[styles.scrollContent, { paddingTop: TOP_PADDING }]}>
          <View style={styles.card}>
            <Text style={styles.title}>Find Courses</Text>
            <FlatList
              data={GOLF_COURSES}
              keyExtractor={item => item.id}
              renderItem={({ item }) => <CourseRow item={item} onPress={() => router.push(`/coursedetails/${item.id}` as any)} />}
              contentContainerStyle={{ paddingVertical: 8 }}
              showsVerticalScrollIndicator={false}
              initialNumToRender={6}
              maxToRenderPerBatch={8}
              windowSize={11}
              removeClippedSubviews={true}
              getItemLayout={(data, index) => ({ length: 84, offset: 84 * index, index })}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const CourseRow = memo(({ item, onPress }: { item: any; onPress: () => void }) => {
  return (
    <TouchableOpacity style={styles.courseRow} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.courseCardBg}>
        <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
          <OptimizedImage
            source={item.images && item.images[0] ? item.images[0] : require('../assets/images/react-logo.png')}
            placeholder={require('../assets/images/react-logo.png')}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.courseInfoCol}>
            <Text style={styles.nameRow}>{item.name}</Text>
            <Text style={styles.location}>{item.location}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
    nameRow: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#222',
      marginBottom: 2,
      textAlign: 'left',
      marginLeft: 0,
    },
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  backButton: {
    position: 'absolute',
    top: 48,
    left: 24,
    zIndex: 2,
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    // maxHeight removed for better scaling
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 20,
    textAlign: 'center',
  },
  courseRow: {
    marginBottom: 24,
    width: '96%',
    alignSelf: 'center',
    maxWidth: 400,
  },
  courseCardBg: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    width: '100%',
  },
  image: { width: 90, height: 68, borderRadius: 12, marginRight: 14, backgroundColor: '#f7f7f7', resizeMode: 'cover' },
  courseInfoCol: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginLeft: 0,
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  nameSmall: { fontSize: 15, fontWeight: 'bold', color: '#222', marginBottom: 2, textAlign: 'left' },
  location: { color: '#888', fontSize: 14 },
  // status dot styles removed
});
