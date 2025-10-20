import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Dimensions, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFavorites } from '../../constants/FavoritesContext';
import { GOLF_COURSES } from '../../constants/golfCourses';
const placeholder = require('../../assets/images/react-logo.png');
const { width } = Dimensions.get('window');

export default function CourseDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const course = GOLF_COURSES.find(c => c.id === id);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  if (!course) return <Text>Course not found</Text>;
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
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Image source={course.images && course.images[0] ? course.images[0] : placeholder} style={styles.headerImage} />
            <Text style={styles.title}>{course.name}</Text>
            <Text style={styles.subtitle}>{course.location}</Text>
            <Text style={styles.meta}>{course.holes} holes / Par {course.par} / {course.yards} yards</Text>
            <View style={styles.ratingRow}>
              <FontAwesome name="star" size={20} color="#FFD600" />
              <FontAwesome name="star" size={20} color="#FFD600" />
              <FontAwesome name="star" size={20} color="#FFD600" />
              <FontAwesome name="star" size={20} color="#FFD600" />
              <FontAwesome name="star-half" size={20} color="#FFD600" />
              <Text style={styles.ratingText}>{course.rating.toFixed(2)}<Text style={{ color: '#888', fontWeight: 'normal' }}>({course.reviews} reviews)</Text></Text>
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>About Club:</Text>
              <Text style={styles.sectionText}>{course.description}</Text>
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Facilities:</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
                {course.facilities.map(fac => (
                  <View key={fac.label} style={styles.facility}>
                    <Ionicons name={fac.icon as any} size={22} color="#43e97b" style={{ marginRight: 6 }} />
                    <Text>{fac.label}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Photos</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
                {course.images && course.images.length > 0
                  ? course.images.map((img, idx) => (
                      <Image key={idx} source={img ? img : placeholder} style={styles.photo} />
                    ))
                  : <Image source={placeholder} style={styles.photo} />
                }
              </ScrollView>
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.bookButton} onPress={() => router.push('/bookingstep1')}>
                <Text style={styles.bookButtonText}>Booking Tee</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.favButton}
                onPress={() => {
                  if (!course) return;
                  if (isFavorite(course.id)) {
                    removeFavorite(course.id);
                  } else {
                    addFavorite({
                      id: course.id,
                      name: course.name,
                      location: course.location,
                      icon: 'golf',
                    });
                  }
                }}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isFavorite(course.id) ? 'heart' : 'heart-outline'}
                  size={32}
                  color={isFavorite(course.id) ? '#43e97b' : '#43e97b'}
                />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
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
    shadowColor: 'transparent',
    elevation: 0,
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
  },
  headerImage: { width: '100%', height: 180, borderRadius: 16, marginBottom: 12, resizeMode: 'cover' },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  meta: {
    color: '#00994d',
    fontSize: 13,
    marginBottom: 8,
    textAlign: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    marginBottom: 8,
    elevation: 2,
  },
  ratingText: { fontWeight: 'bold', fontSize: 16, marginLeft: 8 },
  section: { width: '100%', marginVertical: 10 },
  sectionTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  sectionText: { color: '#222', fontSize: 14 },
  facility: { flexDirection: 'row', alignItems: 'center', marginRight: 18, marginBottom: 8 },
  photo: { width: 120, height: 80, borderRadius: 10, marginRight: 10 },
  buttonRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 24 },
  bookButton: { backgroundColor: '#00994d', borderRadius: 16, paddingVertical: 14, paddingHorizontal: 32, marginRight: 16 },
  bookButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  favButton: { backgroundColor: '#fff', borderRadius: 16, padding: 8, borderWidth: 1, borderColor: '#43e97b' },
});
