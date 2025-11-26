
import { FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { memo, useContext, useEffect, useState } from 'react';
import { Animated, Dimensions, FlatList, RefreshControl, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { api } from '../constants/api';
import { ProfilePicContext } from '../constants/ProfilePicContext';
import OptimizedImage from './components/OptimizedImage';
// import { GOLF_COURSES } from '../constants/golfCourses';

export default function HomeScreen() {
  // Helper function to get color based on weather condition
  const getWeatherColor = (condition: string) => {
    const c = condition.toLowerCase();
    
    // Sunny/Clear conditions
    if (c.includes('sunny') || c.includes('clear')) {
      return '#FFD54F'; // Sunny yellow
    }
    // Partly cloudy
    if (c.includes('partly cloudy') || c.includes('partly')) {
      return '#90CAF9'; // Light blue
    }
    // Cloudy/Overcast
    if (c.includes('cloudy') || c.includes('overcast')) {
      return '#B0BEC5'; // Gray
    }
    // Rainy conditions
    if (c.includes('rain') || c.includes('drizzle') || c.includes('shower')) {
      return '#64B5F6'; // Rain blue
    }
    // Stormy/Thunderstorm
    if (c.includes('storm') || c.includes('thunder')) {
      return '#78909C'; // Dark gray
    }
    // Foggy/Misty
    if (c.includes('fog') || c.includes('mist') || c.includes('haze')) {
      return '#CFD8DC'; // Light gray
    }
    // Windy
    if (c.includes('wind')) {
      return '#81D4FA'; // Windy blue
    }
    // Hot
    if (c.includes('hot')) {
      return '#FFB74D'; // Hot orange
    }
    // Default to green if no match
    return '#A5D6A7';
  };

  const [courseWeather, setCourseWeather] = useState<any[]>([]);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchCourts = async () => {
    setLoadingWeather(true);
    try {
  const res = await fetch(api('/api/courts'));
      const data = await res.json();
      if (res.ok && data.courts) {
        setCourseWeather(
          data.courts.map((court: any) => ({
            id: court.id,
            name: court.court_name,
            location: court.location,
            temp: court.weather?.temp ? `${court.weather.temp}°C` : 'N/A',
            condition: court.weather?.condition || 'N/A',
            image: require('../assets/images/golf.png'),
            color: getWeatherColor(court.weather?.condition || ''),
          }))
        );
      } else {
        setCourseWeather([]);
      }
    } catch (err) {
      setCourseWeather([]);
    }
    setLoadingWeather(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCourts();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchCourts();
  }, []);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('home');
  const { profilePic } = useContext(ProfilePicContext);
  const [userName, setUserName] = useState<string>('');
  const [welcome, setWelcome] = useState<string | null>(null);
  const welcomeOpacity = React.useRef(new Animated.Value(0)).current;
  const welcomeTranslate = React.useRef(new Animated.Value(6)).current;

  // Get time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  React.useEffect(() => {
    if (welcome) {
      // Reset values and animate out quickly
      welcomeOpacity.setValue(1);
      welcomeTranslate.setValue(0);
      const duration = 1500; // quick fade
      const delay = 800; // brief hold before fade
      Animated.timing(welcomeOpacity, { toValue: 0, duration, delay, useNativeDriver: true }).start(({ finished }) => {
        if (finished) setWelcome(null);
      });
      Animated.timing(welcomeTranslate, { toValue: -6, duration, delay, useNativeDriver: true }).start();
    }
  }, [welcome]);

  useFocusEffect(
    React.useCallback(() => {
      const fetchUser = async () => {
        try {
          const userData = await AsyncStorage.getItem('user');
          if (userData) {
            const user = JSON.parse(userData);
            setUserName(user.name || user.firstName || 'User');
          } else {
            // Try to fetch profile if token exists but user cache is empty
            const token = await AsyncStorage.getItem('accessToken');
            if (token) {
              try {
                const res = await fetch(api('/api/users/profile'), {
                  headers: { Authorization: `Bearer ${token}` },
                });
                const j = await res.json();
                if (res.ok && j.user) {
                  await AsyncStorage.setItem('user', JSON.stringify(j.user));
                  setUserName(j.user.name || 'User');
                } else {
                  setUserName('User');
                }
              } catch {
                setUserName('User');
              }
            } else {
              setUserName('User');
            }
          }
          // Load one-time welcome message
          const wm = await AsyncStorage.getItem('welcomeMessage');
          if (wm) {
            try {
              const { name } = JSON.parse(wm);
              setWelcome(`Welcome back, ${name}!`);
            } catch {
              setWelcome('Welcome back!');
            }
            // Clear so it shows once
            await AsyncStorage.removeItem('welcomeMessage');
          } else {
            setWelcome(null);
          }
        } catch {
          setUserName('User');
        }
      };
      fetchUser();
    }, [])
  );

  // Tab navigation handler
  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') {
      // Already on home
    } else if (tab === 'settings') {
      router.push('/settings' as any);
    } else if (tab === 'account') {
      router.push('/account');
    }
  };

  const { height, width } = Dimensions.get('window');
  // Standard top padding for mobile apps
  const TOP_PADDING = 12;

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 0,
            paddingTop: 0,
            paddingHorizontal: 0,
            minHeight: height - 80,
          }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#00C853', '#00796B']}
              tintColor="#00C853"
            />
          }
        >
          {/* Header with gradient and decorative circles */}
          <View style={styles.headerWrapper}>
            <LinearGradient
              colors={["#00C853", "#00796B"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.header}
            >
              {/* Decorative circles inside header */}
              <View style={styles.decorativeCircle1} />
              <View style={styles.decorativeCircle2} />
              <View style={styles.decorativeCircle3} />
              <View style={styles.decorativeCircle4} />
                <TouchableOpacity
                  style={styles.profilePhotoWrapper}
                  onPress={() => router.push('/profile' as any)}
                  activeOpacity={0.8}
                >
                  <View style={styles.profilePhotoCircle}>
                    <ProfilePhoto uri={profilePic} style={styles.profilePhoto} />
                  </View>
                </TouchableOpacity>
              <View style={styles.headerTextContainer}>
                <Text style={styles.greeting}>{getGreeting()}, {userName}</Text>
                <MaterialIcons name="sports-golf" size={24} color="#fff" style={{ marginLeft: 8 }} />
              </View>
              {/* Notification icon removed from header */}
            </LinearGradient>
          </View>

          {/* Search Bar */}
          <View style={styles.searchBarContainer}>
            <View style={styles.searchBar}>
              <TextInput placeholder="Search..." style={styles.searchInput} />
              <Ionicons name="search" size={24} color="#4CAF50" style={styles.filterIcon} />
            </View>
          </View>


          {/* Main Buttons - moved to top under search bar */}
          <View style={styles.buttonGrid}>
            <TouchableOpacity style={styles.button} onPress={() => router.push('/bookingstep1')}>
              <MaterialIcons name="golf-course" size={48} color="#4CAF50" />
              <Text style={styles.buttonText}>Book Tee Time</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => router.push('/mybooking')}>
              <FontAwesome name="check-square-o" size={48} color="#4CAF50" />
              <Text style={styles.buttonText}>My Bookings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => router.push('/favorites')}>
              <FontAwesome name="heart-o" size={48} color="#4CAF50" />
              <Text style={styles.buttonText}>Favorites</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => router.push('/findcourses')}>
              <MaterialIcons name="place" size={48} color="#4CAF50" />
              <Text style={styles.buttonText}>Find Courses</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapButton} onPress={() => router.push('/map')}>
              <Ionicons name="map" size={48} color="#4CAF50" />
              <Text style={styles.buttonText}>Map</Text>
            </TouchableOpacity>
          </View>
          {/* Welcome banner under buttons */}
          {welcome ? (
            <View style={styles.welcomeWrapper}>
              <Animated.View style={{ opacity: welcomeOpacity, transform: [{ translateY: welcomeTranslate }] }}>
                <LinearGradient colors={["#B9F6CA", "#69F0AE"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.welcomePill}>
                  <Ionicons name="sparkles" size={18} color="#0F7C6D" style={{ marginRight: 6 }} />
                  <Text style={styles.welcomeText}>{welcome}</Text>
                </LinearGradient>
              </Animated.View>
            </View>
          ) : null}
          {/* Spacer */}
          <View style={styles.spacer} />

          {/* Weather Reports Slider */}
          <View style={{ marginBottom: 18 }}>
            <Text style={styles.weatherHeader}>Check the Weather Before You Play</Text>
            {loadingWeather ? (
              <Text style={{ textAlign: 'center', color: '#0F7C6D', marginTop: 16 }}>Loading weather...</Text>
            ) : courseWeather.length === 0 ? (
              <Text style={{ textAlign: 'center', color: '#0F7C6D', marginTop: 16 }}>No course weather data available.</Text>
            ) : (
              <FlatList
                data={courseWeather}
                keyExtractor={item => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 2 }}
                renderItem={({ item }) => <WeatherCard item={item} />}
                snapToAlignment="center"
                decelerationRate={0.95}
                pagingEnabled
                initialNumToRender={3}
                maxToRenderPerBatch={4}
                windowSize={5}
                removeClippedSubviews={true}
                getItemLayout={(data, index) => ({ length: 220, offset: 220 * index, index })}
              />
            )}
          </View>
    </ScrollView>
  </View>
      {/* Custom Gradient Tab Bar */}
      <View style={styles.tabBarWrapper}>
        <LinearGradient
          colors={["#00C853", "#00796B"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.tabBarBg}
        >
          <View style={styles.tabBarContent}>
            {/* Home Tab */}
            <TouchableOpacity
              style={[styles.tabPill, activeTab === 'home' && styles.tabPillActive]}
              onPress={() => handleTabPress('home')}
            >
              <Ionicons name="home" size={22} color={activeTab === 'home' ? '#222' : '#fff'} />
              {activeTab === 'home' && <Text style={styles.tabPillText}>Home</Text>}
            </TouchableOpacity>
            {/* Shop Tab */}
            <TouchableOpacity
              style={[styles.tabPill, activeTab === 'settings' && styles.tabPillActive]}
              onPress={() => handleTabPress('settings')}
            >
              <Ionicons name="storefront" size={22} color={activeTab === 'settings' ? '#222' : '#fff'} />
              {activeTab === 'settings' && <Text style={styles.tabPillText}>Shop</Text>}
            </TouchableOpacity>
            {/* Notification Tab */}
            <TouchableOpacity
              style={[styles.tabPill, activeTab === 'notification' && styles.tabPillActive]}
              onPress={() => {
                setActiveTab('notification');
                router.push('/notification' as any);
              }}
            >
              <Ionicons name="notifications-outline" size={22} color={activeTab === 'notification' ? '#222' : '#fff'} />
              {activeTab === 'notification' && <Text style={styles.tabPillText}>Notifications</Text>}
            </TouchableOpacity>
            {/* Account Tab */}
            <TouchableOpacity
              style={[styles.tabPill, activeTab === 'account' && styles.tabPillActive]}
              onPress={() => handleTabPress('account')}
            >
              <Ionicons name="person" size={22} color={activeTab === 'account' ? '#222' : '#fff'} />
              {activeTab === 'account' && <Text style={styles.tabPillText}>Account</Text>}
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
}

// Small memoized components
const ProfilePhoto = memo(function _ProfilePhoto({ uri, style }: { uri?: string | null; style?: any }) {
  const source = uri ? { uri } : require('../assets/images/icon.png');
  return <OptimizedImage source={source} placeholder={require('../assets/images/icon.png')} style={style} />;
});

const styles = StyleSheet.create({
  weatherHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F7C6D',
    marginBottom: 20,
    marginTop: 8,
    textAlign: 'center',
  },
  weatherSlideCard: {
    width: 240,
    height: 220,
    borderRadius: 24,
    marginHorizontal: 12,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    backgroundColor: '#E0F7FA',
  },
  weatherSlideImg: {
    width: 120,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 8,
    marginTop: 8,
    alignSelf: 'center',
    alignItems: 'center',
  },
  weatherSlideTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
    textAlign: 'center',
  },
  weatherSlideSubtitle: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
    textAlign: 'center',
  },
  weatherSlideTemp: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    marginRight: 8,
    textAlign: 'center',
  },
  weatherSlideCondition: {
    fontSize: 16,
    color: '#009688',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  weatherGolfImg: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginLeft: 12,
    resizeMode: 'cover',
  },
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: {
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
     marginTop: 32,
    height: 180,
    elevation: 4,
    // backgroundColor removed for gradient
  },
  welcomeWrapper: {
    alignItems: 'center',
    marginTop: -40,
    marginBottom: 48,
  },
  welcomePill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  welcomeText: {
    color: '#0F7C6D',
    fontWeight: '700',
    fontSize: 14,
  },
  profilePhotoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  profilePhotoCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#e0f7fa',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#0F7C6D',
    position: 'relative',
  },
  profilePhoto: {
    width: 62,
    height: 62,
    borderRadius: 31,
    resizeMode: 'cover',
  },
  headerTextContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', marginLeft: 12 },
  greeting: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  bellIcon: { marginLeft: 8 },
  searchBarContainer: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 24,
    marginTop: -16,
    height: 56,
  },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 30, paddingHorizontal: 12, paddingVertical: 1,
    elevation: 2, width: '80%',
  },
  searchInput: { flex: 1, fontSize: 16 },
  filterIcon: { marginLeft: 8 },
  filterButton: { padding: 4 },
  weatherCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    alignItems: 'flex-start',
  },
  weatherTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F7C6D',
  },
  weatherDesc: {
    fontSize: 14,
    color: '#888',
  },
  weatherTemp: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
    marginRight: 12,
  },
  weatherCondition: {
    fontSize: 16,
    color: '#FFD600',
    fontWeight: 'bold',
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
    marginTop: 16,
    gap: 0,
    paddingHorizontal: 8,
  },
  button: {
    width: '47%',
    aspectRatio: 1.2,
    backgroundColor: '#fff',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    marginBottom: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    marginTop: 0,
  },
  mapButton: {
    width: '100%',
    aspectRatio: 4.5/1.2,
    backgroundColor: '#fff',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    marginBottom: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    marginTop: 0,
    alignSelf: 'center',
  },
  buttonText: {
    marginTop: 8,
    color: '#4CAF50',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  spacer: { flex: 1 },
  headerWrapper: {
    position: 'relative',
    marginBottom: 16,
    marginTop: 32,
    overflow: 'hidden', // Ensure nothing extends outside wrapper
    borderRadius: 24, // Match header border radius for proper clipping
  },
  decorativeCircle1: {
    position: 'absolute',
    top: -20,
    left: 20,
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.2)', // White circle
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  decorativeCircle2: {
    position: 'absolute',
    top: 30,
    right: 40,
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.15)', // White circle
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  decorativeCircle3: {
    position: 'absolute',
    bottom: 20,
    right: -10,
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.1)', // White circle
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  decorativeCircle4: {
    position: 'absolute',
    bottom: -15,
    left: -20,
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.25)', // White circle
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  tabBarWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    marginBottom: 24,
    zIndex: 10,
  },
  tabBarBg: {
    width: '94%',
    borderRadius: 32,
    paddingVertical: 10,
    paddingHorizontal: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    backgroundColor: 'transparent',
  },
  tabBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 8,
  },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginHorizontal: 6,
    backgroundColor: 'transparent',
    minWidth: 40,
    minHeight: 36,
  },
  tabPillActive: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tabPillText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 15,
    marginLeft: 8,
    paddingRight: 4,
  },
});

const WeatherCard = memo(({ item }: { item: any }) => (
  <View style={[styles.weatherSlideCard, { backgroundColor: item.color }]}> 
    <TouchableOpacity activeOpacity={0.9} style={{ flex: 1 }}>
      {/* Name at top */}
      <View style={{ alignItems: 'center', marginBottom: 4 }}>
        <Text style={styles.weatherSlideTitle}>{item.name}</Text>
        <Text style={styles.weatherSlideSubtitle}>{item.location}</Text>
      </View>
      {/* Centered image */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <OptimizedImage source={item.image} placeholder={require('../assets/images/golf.png')} style={styles.weatherSlideImg} resizeMode="contain" />
      </View>
      {/* Temp/Condition at bottom */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 8, marginBottom: 0 }}>
        <Text style={styles.weatherSlideTemp}>{item.temp}</Text>
        <Text style={styles.weatherSlideCondition}>{item.condition}</Text>
      </View>
    </TouchableOpacity>
  </View>
));
