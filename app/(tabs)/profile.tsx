import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";

export default function ProfileScreen() {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    role: "",
    driverId: "",
  });
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const loadUserInfo = async () => {
      try {
        const name = await AsyncStorage.getItem("userName");
        const email = await AsyncStorage.getItem("userEmail");
        const role = await AsyncStorage.getItem("userRole");
        const driverId = await AsyncStorage.getItem("driverId");

        setUserInfo({
          name: name || "Driver",
          email: email || "N/A",
          role: role || "N/A",
          driverId: driverId || "N/A",
        });
      } catch (error) {
        console.error("Error loading user info:", error);
      } finally {
        setLoading(false);
      }
    };

    loadUserInfo();
  }, []);

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        onPress: () => {},
        style: "cancel",
      },
      {
        text: "Logout",
        onPress: async () => {
          setLoggingOut(true);
          try {
            await AsyncStorage.removeItem("authToken");
            await AsyncStorage.removeItem("userEmail");
            await AsyncStorage.removeItem("userRole");
            await AsyncStorage.removeItem("userName");
            await AsyncStorage.removeItem("driverId");
            router.replace("../login");
          } catch (error) {
            console.error("Error logging out:", error);
            Alert.alert("Error", "Failed to logout");
            setLoggingOut(false);
          }
        },
        style: "destructive",
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#32c7a4" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText style={styles.headerEmoji}>👤</ThemedText>
        <ThemedText style={styles.headerTitle}>Profile</ThemedText>
      </ThemedView>

      {/* User Info Card */}
      <ThemedView style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <ThemedText style={styles.avatar}>👨‍💼</ThemedText>
        </View>

        <ThemedText type="subtitle" style={styles.userName}>
          {userInfo.name}
        </ThemedText>
        <ThemedText style={styles.userRole}>{userInfo.role}</ThemedText>
      </ThemedView>

      {/* User Details */}
      <ThemedView style={styles.detailsSection}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Account Information
        </ThemedText>

        <View style={styles.detailCard}>
          <ThemedText style={styles.detailLabel}>📧 Email</ThemedText>
          <ThemedText style={styles.detailValue}>{userInfo.email}</ThemedText>
        </View>

        <View style={styles.detailCard}>
          <ThemedText style={styles.detailLabel}>🪪 Driver ID</ThemedText>
          <ThemedText style={styles.detailValue}>
            {userInfo.driverId}
          </ThemedText>
        </View>

        <View style={styles.detailCard}>
          <ThemedText style={styles.detailLabel}>👥 Role</ThemedText>
          <ThemedText style={styles.detailValue}>{userInfo.role}</ThemedText>
        </View>
      </ThemedView>

      {/* Stats Section */}
      <ThemedView style={styles.statsSection}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Performance
        </ThemedText>

        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>Orders Completed</ThemedText>
            <ThemedText style={styles.statValue}>24</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>This Week</ThemedText>
            <ThemedText style={styles.statValue}>8</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>Rating</ThemedText>
            <ThemedText style={styles.statValue}>4.8⭐</ThemedText>
          </View>
        </View>
      </ThemedView>

      {/* Debug Button */}
      <ThemedView style={styles.actionSection}>
        <Pressable
          style={styles.debugButton}
          onPress={() => router.push("/debug")}
        >
          <ThemedText style={styles.debugText}>🔍 View Debug Data</ThemedText>
        </Pressable>
      </ThemedView>

      {/* Logout Button */}
      <ThemedView style={styles.actionSection}>
        <Pressable
          style={styles.logoutButton}
          onPress={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.logoutText}>🚪 Logout</ThemedText>
          )}
        </Pressable>
      </ThemedView>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  header: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: "#32c7a4",
    alignItems: "center",
    gap: 8,
  },
  headerEmoji: {
    fontSize: 48,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
  },
  profileCard: {
    marginHorizontal: 16,
    marginVertical: 20,
    paddingVertical: 32,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    alignItems: "center",
    gap: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(50, 199, 164, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  avatar: {
    fontSize: 48,
  },
  userName: {
    fontSize: 24,
    fontWeight: "700",
  },
  userRole: {
    fontSize: 14,
    color: "#32c7a4",
    fontWeight: "600",
  },
  detailsSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  detailCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    gap: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  detailLabel: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "600",
  },
  detailValue: {
    fontSize: 15,
    color: "#1f2937",
    fontWeight: "500",
  },
  statsSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  statItem: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    gap: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statLabel: {
    fontSize: 11,
    color: "#6b7280",
    textAlign: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#32c7a4",
  },
  actionSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  logoutButton: {
    backgroundColor: "#ef4444",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  debugButton: {
    backgroundColor: "#3b82f6",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  debugText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
