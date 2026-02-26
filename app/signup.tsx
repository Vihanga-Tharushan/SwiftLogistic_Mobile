import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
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

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  // Load saved form data on component mount
  useEffect(() => {
    loadFormData();
  }, []);

  // Save form data to device storage
  const saveFormData = async (data: {
    name: string;
    email: string;
    phone: string;
    address: string;
    password: string;
  }) => {
    try {
      await AsyncStorage.setItem("signupFormData", JSON.stringify(data));
    } catch (error) {
      console.error("Error saving form data:", error);
    }
  };

  // Load form data from device storage
  const loadFormData = async () => {
    try {
      const savedData = await AsyncStorage.getItem("signupFormData");
      if (savedData) {
        const data = JSON.parse(savedData);
        setName(data.name || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
        setAddress(data.address || "");
        setPassword(data.password || "");
      }
    } catch (error) {
      console.error("Error loading form data:", error);
    }
  };

  // Clear saved form data
  const clearFormData = async () => {
    try {
      await AsyncStorage.removeItem("signupFormData");
    } catch (error) {
      console.error("Error clearing form data:", error);
    }
  };

  const validateForm = () => {
    if (
      !name ||
      !email ||
      !phone ||
      !password ||
      !confirmPassword ||
      !address
    ) {
      Alert.alert("Error", "Please fill in all fields");
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return false;
    }
    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const handleSignup = async () => {
    if (!validateForm()) {
      return;
    }

    // Save form data to device before sending to server
    await saveFormData({ name, email, phone, address, password });

    setLoading(true);
    try {
      // Check if user already exists
      const existingDriversJson = await AsyncStorage.getItem("drivers");
      const existingDrivers = existingDriversJson
        ? JSON.parse(existingDriversJson)
        : [];

      const userExists = existingDrivers.some(
        (driver: any) => driver.email === email,
      );
      if (userExists) {
        Alert.alert(
          "Error",
          "Email already registered. Please use a different email or login.",
        );
        setLoading(false);
        return;
      }

      // Create new driver profile
      const newDriver = {
        id: Date.now().toString(),
        name,
        email,
        phone,
        address,
        password,
        role: "driver",
        createdAt: new Date().toISOString(),
      };

      // Save to drivers array
      const updatedDrivers = [...existingDrivers, newDriver];
      await AsyncStorage.setItem("drivers", JSON.stringify(updatedDrivers));

      // Store user profile data after successful signup
      await AsyncStorage.setItem(
        "userProfile",
        JSON.stringify({
          name,
          email,
          phone,
          address,
          password,
          createdAt: new Date().toISOString(),
        }),
      );

      // Clear form data after successful signup
      await clearFormData();

      Alert.alert("Success", "Account created! Please login now.", [
        {
          text: "OK",
          onPress: () => {
            router.push("/login");
          },
        },
      ]);
    } catch (error) {
      Alert.alert(
        "Sign Up Error",
        error instanceof Error ? error.message : "Failed to sign up",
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
            <Text style={styles.title}>Sign Up</Text>
            <Text style={styles.subtitle}>Create your driver account</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Name:</Text>
              <TextInput
                placeholder="Enter your name"
                style={styles.input}
                value={name}
                onChangeText={setName}
                editable={!loading}
                placeholderTextColor="#9ca3af"
              />
            </View>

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
              <Text style={styles.label}>Phone:</Text>
              <TextInput
                placeholder="Enter your phone number"
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                editable={!loading}
                placeholderTextColor="#9ca3af"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Address:</Text>
              <TextInput
                placeholder="Enter your address"
                style={styles.input}
                value={address}
                onChangeText={setAddress}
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

            <View style={styles.formGroup}>
              <Text style={styles.label}>Confirm Password:</Text>
              <TextInput
                placeholder="Confirm your password"
                style={styles.input}
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                editable={!loading}
                placeholderTextColor="#9ca3af"
              />
            </View>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#32c7a4" }]}
              onPress={handleSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.buttonText}>Sign Up</Text>
              )}
            </TouchableOpacity>

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>already have an account? </Text>
              <TouchableOpacity>
                <Text
                  style={[styles.footerLink, { color: "#32c7a4" }]}
                  onPress={() => {
                    router.push("/login");
                  }}
                >
                  Login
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
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 24,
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
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#252d2c",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 14,
    color: "#1f2937",
    backgroundColor: "#f9fafb",
  },
  button: {
    width: "100%",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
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
