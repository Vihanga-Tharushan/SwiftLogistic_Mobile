import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      // Get drivers from local storage
      const driversJson = await AsyncStorage.getItem("drivers");
      const drivers = driversJson ? JSON.parse(driversJson) : [];

      // Find user by email
      const driver = drivers.find((d: any) => d.email === email);

      if (!driver) {
        Alert.alert("Login Failed", "User not found. Please sign up first.");
        setLoading(false);
        return;
      }

      // Check password
      if (driver.password !== password) {
        Alert.alert("Login Failed", "Incorrect password. Please try again.");
        setLoading(false);
        return;
      }

      // Check if user role is driver
      if (driver.role !== "driver") {
        Alert.alert(
          "Access Denied",
          "Only drivers are allowed to access this application.",
        );
        setLoading(false);
        return;
      }

      // Store authentication data for logout functionality
      await AsyncStorage.setItem("authToken", driver.id || "");
      await AsyncStorage.setItem("userEmail", email);
      await AsyncStorage.setItem("userRole", driver.role);
      await AsyncStorage.setItem("userName", driver.name);
      await AsyncStorage.setItem("driverId", driver.id);

      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert(
        "Login Error",
        error instanceof Error
          ? error.message
          : "Failed to login. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.innerContainer}>
          <View
            style={[styles.card, { borderColor: "#32c7a4", borderWidth: 1 }]}
          >
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>🚚</Text>
            </View>
            <Text style={styles.title}>Login</Text>
            <Text style={styles.subtitle}>Please enter your credentials</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Email:</Text>
              <TextInput
                placeholder="Enter your email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                editable={!loading}
                placeholderTextColor="#9ca3af"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Password:</Text>
              <TextInput
                placeholder="Enter your password"
                style={styles.input}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                editable={!loading}
                placeholderTextColor="#9ca3af"
              />
            </View>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#32c7a4" }]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.buttonText}>Login</Text>
              )}
            </TouchableOpacity>

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>first time here? </Text>
              <TouchableOpacity>
                <Text
                  style={[styles.footerLink, { color: "#32c7a4" }]}
                  onPress={() => {
                    router.push("/signup");
                  }}
                >
                  SignUp
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    flexGrow: 1,
  },
  innerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    paddingHorizontal: 24,
    paddingVertical: 32,
    borderRadius: 16,
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  logo: {
    width: 200,
    height: 40,
    alignSelf: "center",
    marginBottom: 24,
    resizeMode: "contain",
  },
  logoContainer: {
    alignSelf: "center",
    marginBottom: 24,
  },
  logoText: {
    fontSize: 48,
    textAlign: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#252d2c",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 24,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#252d2c",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    color: "#1f2937",
    backgroundColor: "#f9fafb",
  },
  button: {
    width: "100%",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },
  footerText: {
    fontSize: 14,
    color: "#6b7280",
  },
  footerLink: {
    fontSize: 14,
    fontWeight: "600",
  },
});
