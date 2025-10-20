
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

type GolfItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: string;
  color: string;
  category: string;
};

type CartItem = GolfItem & {
  quantity: number;
};

const GOLF_ITEMS: GolfItem[] = [
  {
    id: '1',
    name: 'Pro Golf Balls',
    price: 14500,
    description: 'Premium 12-pack Titleist balls',
    icon: 'circle-outline',
    color: '#4CAF50',
    category: 'Balls',
  },
  {
    id: '2',
    name: 'Driver Club',
    price: 95000,
    description: 'Titanium driver, 460cc head',
    icon: 'golf',
    color: '#FF6B35',
    category: 'Clubs',
  },
  {
    id: '3',
    name: 'Putter',
    price: 47500,
    description: 'Precision mallet putter',
    icon: 'flag-variant',
    color: '#9C27B0',
    category: 'Clubs',
  },
  {
    id: '4',
    name: 'Golf Glove',
    price: 7900,
    description: 'Premium Cabretta leather',
    icon: 'hand-back-right-outline',
    color: '#FF9800',
    category: 'Accessories',
  },
  {
    id: '5',
    name: 'Golf Bag',
    price: 60000,
    description: 'Deluxe cart bag, 14 dividers',
    icon: 'bag-personal-outline',
    color: '#F44336',
    category: 'Bags',
  },
  {
    id: '6',
    name: 'Golf Tees (100pk)',
    price: 4100,
    description: 'Premium wooden tees mix',
    icon: 'golf-tee',
    color: '#00BCD4',
    category: 'Accessories',
  },
  {
    id: '7',
    name: 'Range Finder',
    price: 79000,
    description: 'Laser rangefinder, 600yd',
    icon: 'binoculars',
    color: '#673AB7',
    category: 'Tech',
  },
  {
    id: '8',
    name: 'Golf Shoes',
    price: 41000,
    description: 'Waterproof, spiked sole',
    icon: 'shoe-sneaker',
    color: '#3F51B5',
    category: 'Apparel',
  },
  {
    id: '9',
    name: 'Golf Cap',
    price: 3500,
    description: 'UV protection, adjustable',
    icon: 'hat-fedora',
    color: '#FFC107',
    category: 'Apparel',
  },
  {
    id: '10',
    name: 'Golf Umbrella',
    price: 8500,
    description: 'Large windproof, 62" canopy',
    icon: 'umbrella-outline',
    color: '#E91E63',
    category: 'Accessories',
  },
];

export default function SettingsScreen() {
  const router = useRouter();
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [showCart, setShowCart] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState<GolfItem | null>(null);

  const addToCart = (item: GolfItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id);
      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === itemId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return prevCart.filter((i) => i.id !== itemId);
    });
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(0);
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const openDetails = (item: GolfItem) => setSelectedItem(item);
  const closeDetails = () => setSelectedItem(null);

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

      {/* Cart Icon Badge */}
      {getTotalItems() > 0 && (
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => setShowCart(!showCart)}
          activeOpacity={0.7}
        >
          <View style={styles.cartCircle}>
            <Ionicons name="cart" size={24} color="#34C759" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{getTotalItems()}</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {!showCart ? (
            <View style={styles.card}>
              <View style={styles.header}>
                <Ionicons name="storefront" size={32} color="#0F7C6D" />
                <Text style={styles.title}>Golf Pro Shop</Text>
                <Text style={styles.subtitle}>Premium golf equipment & accessories</Text>
              </View>

              {GOLF_ITEMS.map((item) => {
                const inCart = cart.find((i) => i.id === item.id);
                return (
                  <View key={item.id} style={styles.itemCard}>
                    <View style={[styles.iconCircle, { backgroundColor: item.color + '20' }]}>
                      <MaterialCommunityIcons name={item.icon as any} size={28} color={item.color} />
                    </View>
                    <View style={styles.itemDetails}>
                      {!inCart && (
                        <View style={styles.itemHeader}>
                          <Text style={styles.itemName} numberOfLines={1} ellipsizeMode="tail">{item.name}</Text>
                        </View>
                      )}
                      <View style={styles.itemFooter}>
                        <Text style={styles.itemPrice}>Rs. {item.price.toLocaleString()}</Text>
                        <TouchableOpacity
                          style={[styles.addButton, inCart && styles.addButtonActive]}
                          onPress={() => addToCart(item)}
                          activeOpacity={0.7}
                        >
                          <Ionicons
                            name={inCart ? 'checkmark' : 'cart'}
                            size={14}
                            color="#fff"
                          />
                          <Text style={styles.addButtonText}>
                            {inCart ? `${inCart.quantity}` : 'Add'}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={styles.card}>
              <View style={styles.header}>
                <Ionicons name="cart" size={32} color="#0F7C6D" />
                <Text style={styles.title}>Shopping Cart</Text>
                <Text style={styles.subtitle}>{getTotalItems()} items in your cart</Text>
              </View>

              {cart.length === 0 ? (
                <View style={styles.emptyCart}>
                  <Ionicons name="cart-outline" size={64} color="#ccc" />
                  <Text style={styles.emptyCartText}>Your cart is empty</Text>
                  <TouchableOpacity
                    style={styles.shopButton}
                    onPress={() => setShowCart(false)}
                  >
                    <Text style={styles.shopButtonText}>Continue Shopping</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  {cart.map((item) => (
                    <View key={item.id} style={styles.cartItemCard}>
                      <View style={[styles.iconCircleSmall, { backgroundColor: item.color + '20' }]}>
                        <MaterialCommunityIcons name={item.icon as any} size={18} color={item.color} />
                      </View>
                      <View style={styles.quantityControls}>
                        <TouchableOpacity
                          style={styles.quantityButton}
                          onPress={() => removeFromCart(item.id)}
                        >
                          <Ionicons name="remove-circle" size={20} color="#FF5252" />
                        </TouchableOpacity>
                        <Text style={styles.quantityText}>{item.quantity}</Text>
                        <TouchableOpacity
                          style={styles.quantityButton}
                          onPress={() => addToCart(item)}
                        >
                          <Ionicons name="add-circle" size={20} color="#4CAF50" />
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.cartItemTotal}>Rs. {(item.price * item.quantity).toLocaleString()}</Text>
                    </View>
                  ))}

                  <View style={styles.cartSummary}>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Subtotal:</Text>
                      <Text style={styles.summaryValue}>Rs. {parseFloat(getTotalPrice()).toLocaleString()}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Shipping:</Text>
                      <Text style={styles.summaryValueFree}>FREE</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.summaryRow}>
                      <Text style={styles.totalLabel}>Total:</Text>
                      <Text style={styles.totalValue}>Rs. {parseFloat(getTotalPrice()).toLocaleString()}</Text>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.8}>
                    <LinearGradient
                      colors={['#2ec25fff', '#0F7C6D']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.checkoutGradient}
                    >
                      <Ionicons name="card" size={20} color="#fff" />
                      <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
                    </LinearGradient>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.continueShoppingButton}
                    onPress={() => setShowCart(false)}
                  >
                    <Text style={styles.continueShoppingText}>← Continue Shopping</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Item Details Modal */}
      <Modal visible={!!selectedItem} animationType="slide" transparent onRequestClose={closeDetails}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            {selectedItem && (
              <>
                <View style={[styles.iconCircle, { backgroundColor: selectedItem.color + '20', marginRight: 0, alignSelf: 'center' }]}>
                  <MaterialCommunityIcons name={selectedItem.icon as any} size={36} color={selectedItem.color} />
                </View>
                <Text style={styles.modalTitle}>{selectedItem.name}</Text>
                <Text style={styles.modalCategory}>{selectedItem.category}</Text>
                <Text style={styles.modalPrice}>Rs. {selectedItem.price.toLocaleString()}</Text>
                <Text style={styles.modalDesc}>{selectedItem.description}</Text>
                <View style={styles.modalActions}>
                  <TouchableOpacity style={[styles.modalBtn, styles.modalBtnOutline]} onPress={closeDetails}>
                    <Text style={styles.modalBtnOutlineText}>Close</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.modalBtn} onPress={() => { addToCart(selectedItem); }}>
                    <Ionicons name="cart" size={16} color="#fff" />
                    <Text style={styles.modalBtnText}>Add One</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  cartButton: {
    position: 'absolute',
    top: 48,
    right: 24,
    zIndex: 2,
  },
  cartCircle: {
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
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF5252',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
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
  header: {
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 8,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  itemCard: {
    backgroundColor: '#F8FDFB',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E0F2F1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    width: '100%',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    flex: 1,
  },
  itemFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 12,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F7C6D',
    marginRight: 8,
  },
  addButton: {
    backgroundColor: '#0F7C6D',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 16,
    gap: 4,
  },
  addButtonActive: {
    backgroundColor: '#4CAF50',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  cartItemCard: {
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    width: '100%',
  },
  iconCircleSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cartItemDetails: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },
  cartItemPrice: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  quantityButton: {
    padding: 4,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
    marginHorizontal: 8,
    minWidth: 24,
    textAlign: 'center',
  },
  cartItemTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F7C6D',
    minWidth: 56,
    textAlign: 'right',
  },
  detailsLink: {
    color: '#0F7C6D',
    fontSize: 12,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 12,
  },
  modalCategory: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '600',
    marginTop: 4,
  },
  modalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F7C6D',
    marginTop: 6,
  },
  modalDesc: {
    fontSize: 13,
    color: '#555',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 10,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    columnGap: 12,
    marginTop: 8,
  },
  modalBtn: {
    backgroundColor: '#0F7C6D',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
  modalBtnOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#0F7C6D',
  },
  modalBtnOutlineText: {
    color: '#0F7C6D',
    fontWeight: '700',
  },
  cartSummary: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    marginBottom: 16,
    width: '100%',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#666',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },
  summaryValueFree: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4CAF50',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F7C6D',
  },
  checkoutButton: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  checkoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  continueShoppingButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  continueShoppingText: {
    color: '#0F7C6D',
    fontSize: 15,
    fontWeight: '600',
  },
  emptyCart: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyCartText: {
    fontSize: 18,
    color: '#888',
    marginTop: 16,
    marginBottom: 24,
  },
  shopButton: {
    backgroundColor: '#0F7C6D',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  shopButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
