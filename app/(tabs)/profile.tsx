import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  User,
  Heart,
  ShoppingBag,
  Settings,
  CreditCard,
  MapPin,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
} from "lucide-react-native";
import { useWishlist } from "@/contexts/wishlist-context";
import { useCart } from "@/contexts/cart-context";

interface MenuItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
  testID?: string;
}

function MenuItem({ icon, title, subtitle, onPress, testID }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} testID={testID}>
      <View style={styles.menuItemLeft}>
        <View style={styles.menuItemIcon}>{icon}</View>
        <View>
          <Text style={styles.menuItemTitle}>{title}</Text>
          {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <ChevronRight size={20} color="#9ca3af" />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { items: wishlistItems } = useWishlist();
  const { totalItems } = useCart();

  const handleMenuPress = (item: string) => {
    Alert.alert("Coming Soon", `${item} feature will be available soon!`);
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", style: "destructive", onPress: () => {
          Alert.alert("Success", "You have been logged out!");
        }},
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#6366f1", "#8b5cf6"]}
        style={styles.header}
      >
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <User size={32} color="#ffffff" />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>John Doe</Text>
            <Text style={styles.profileEmail}>john.doe@example.com</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{totalItems}</Text>
            <Text style={styles.statLabel}>Cart Items</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{wishlistItems.length}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <MenuItem
            icon={<ShoppingBag size={20} color="#6366f1" />}
            title="My Orders"
            subtitle="Track your orders"
            onPress={() => handleMenuPress("My Orders")}
            testID="my-orders"
          />
          
          <MenuItem
            icon={<Heart size={20} color="#ef4444" />}
            title="Wishlist"
            subtitle={`${wishlistItems.length} items saved`}
            onPress={() => handleMenuPress("Wishlist")}
            testID="wishlist"
          />
          
          <MenuItem
            icon={<MapPin size={20} color="#10b981" />}
            title="Addresses"
            subtitle="Manage delivery addresses"
            onPress={() => handleMenuPress("Addresses")}
            testID="addresses"
          />
          
          <MenuItem
            icon={<CreditCard size={20} color="#f59e0b" />}
            title="Payment Methods"
            subtitle="Cards and payment options"
            onPress={() => handleMenuPress("Payment Methods")}
            testID="payment-methods"
          />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <MenuItem
            icon={<Bell size={20} color="#8b5cf6" />}
            title="Notifications"
            subtitle="Push notifications and emails"
            onPress={() => handleMenuPress("Notifications")}
            testID="notifications"
          />
          
          <MenuItem
            icon={<Settings size={20} color="#6b7280" />}
            title="Settings"
            subtitle="App preferences"
            onPress={() => handleMenuPress("Settings")}
            testID="settings"
          />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <MenuItem
            icon={<HelpCircle size={20} color="#06b6d4" />}
            title="Help & Support"
            subtitle="FAQs and contact us"
            onPress={() => handleMenuPress("Help & Support")}
            testID="help-support"
          />
          
          <MenuItem
            icon={<LogOut size={20} color="#ef4444" />}
            title="Logout"
            onPress={handleLogout}
            testID="logout"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: "#e0e7ff",
  },
  content: {
    flex: 1,
  },
  statsContainer: {
    backgroundColor: "#ffffff",
    marginHorizontal: 20,
    marginTop: -16,
    borderRadius: 12,
    flexDirection: "row",
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "500",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#f3f4f6",
    marginVertical: 8,
  },
  menuSection: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  menuItem: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f9fafb",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: "#6b7280",
  },
});