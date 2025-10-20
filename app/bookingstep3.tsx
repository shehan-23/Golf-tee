import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function BookingStep3Screen() {
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardType, setCardType] = useState('visa');
  const router = useRouter();
  const { width } = Dimensions.get('window');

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
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: 40 }]} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            {/* Payment summary section */}
            <View style={styles.paymentSummary}>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>Golf Course</Text>
                <Text style={styles.paymentAmount}>Rs 12000</Text>
              </View>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>Caddy Service</Text>
                <Text style={styles.paymentAmount}>Rs 3000</Text>
              </View>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>Cart Service</Text>
                <Text style={styles.paymentAmount}>Rs 2000</Text>
              </View>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>Golf Clubs</Text>
                <Text style={styles.paymentAmount}>Rs 2500</Text>
              </View>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>Service Fee</Text>
                <Text style={styles.paymentAmount}>Rs 200</Text>
              </View>
              <View style={styles.paymentRowTotal}>
                <Text style={styles.paymentTotalLabel}>Total</Text>
                <Text style={styles.paymentTotalAmount}>Rs 19700</Text>
              </View>
            </View>
            <Text style={[styles.title, { marginTop: 32 }]}>Payment Details</Text>
            {/* Card Type Selector */}
            <View style={styles.cardTypeRow}>
              <TouchableOpacity style={styles.cardTypeOption} onPress={() => setCardType('visa')}>
                <View style={[styles.radioDot, cardType === 'visa' && styles.radioDotSelected]} />
                <Text style={styles.cardTypeLabel}>Visa</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cardTypeOption} onPress={() => setCardType('mastercard')}>
                <View style={[styles.radioDot, cardType === 'mastercard' && styles.radioDotSelected]} />
                <Text style={styles.cardTypeLabel}>MasterCard</Text>
              </TouchableOpacity>
            </View>
            {/* Cardholder Name */}
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <FontAwesome name="user" size={20} color="#aaa" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={cardName}
                  onChangeText={setCardName}
                  placeholder="Cardholder Name"
                  placeholderTextColor="#aaa"
                  autoCapitalize="words"
                />
              </View>
            </View>
            {/* Card Number */}
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <FontAwesome name="credit-card" size={20} color="#aaa" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={cardNumber}
                  onChangeText={setCardNumber}
                  placeholder="Card Number"
                  placeholderTextColor="#aaa"
                  keyboardType="number-pad"
                  maxLength={19}
                />
              </View>
            </View>
            {/* Expiry and CVV */}
            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between' }}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}> 
                <View style={styles.inputWrapper}>
                  <FontAwesome name="calendar" size={20} color="#aaa" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    value={expiry}
                    onChangeText={setExpiry}
                    placeholder="MM/YY"
                    placeholderTextColor="#aaa"
                    keyboardType="number-pad"
                    maxLength={5}
                  />
                </View>
              </View>
              <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}> 
                <View style={styles.inputWrapper}>
                  <FontAwesome name="lock" size={20} color="#aaa" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    value={cvv}
                    onChangeText={setCvv}
                    placeholder="CVV"
                    placeholderTextColor="#aaa"
                    keyboardType="number-pad"
                    maxLength={4}
                    secureTextEntry
                  />
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.payButton} onPress={() => router.push('/') /* Replace with payment logic */}>
              <Text style={styles.payButtonText}>Pay & Book</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  cardTypeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    gap: 32,
  },
  cardTypeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  radioDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#0F7C6D',
    backgroundColor: '#fff',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioDotSelected: {
    backgroundColor: '#0F7C6D',
    borderColor: '#0F7C6D',
  },
  cardTypeLabel: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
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
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
  },
  paymentSummary: {
    width: '100%',
    backgroundColor: '#F7F7F7',
    borderRadius: 16,
    padding: 18,
    marginBottom: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 8,
  },
  paymentLabel: {
    fontSize: 16,
    color: '#444',
  },
  paymentAmount: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
  },
  paymentTotalLabel: {
    fontSize: 18,
    color: '#222',
    fontWeight: 'bold',
  },
  paymentTotalAmount: {
    fontSize: 18,
    color: '#0F7C6D',
    fontWeight: 'bold',
  },
  inputGroup: {
    width: '100%',
    marginBottom: 18,
    minHeight: 56,
    justifyContent: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    width: '100%',
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    borderWidth: 0,
    fontSize: 16,
    backgroundColor: 'transparent',
    color: '#222',
    height: 48,
    paddingVertical: 0,
  },
  payButton: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    width: '100%',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  payButtonText: {
    color: '#0F7C6D',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
