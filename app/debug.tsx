import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function DebugScreen() {
  const router = useRouter();
  const [storageData, setStorageData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      // Get all keys from AsyncStorage
      const allKeys = await AsyncStorage.getAllKeys();
      const allData: Record<string, any> = {};

      // Get value for each key
      for (const key of allKeys) {
        const value = await AsyncStorage.getItem(key);
        allData[key] = value ? JSON.parse(value) : value;
      }

      setStorageData(allData);
    } catch (error) {
      Alert.alert("Error", "Failed to load storage data");
    } finally {
      setLoading(false);
    }
  };

  const clearAllData = async () => {
    Alert.alert("Clear All Data?", "This will delete all stored data", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Clear",
        onPress: async () => {
          try {
            await AsyncStorage.clear();
            setStorageData({});
            Alert.alert("Success", "All data cleared");
          } catch (error) {
            Alert.alert("Error", "Failed to clear data");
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
    <ScrollView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText style={styles.headerEmoji}>🔍</ThemedText>
        <ThemedText style={styles.headerTitle}>Debug Storage</ThemedText>
      </ThemedView>

      <ThemedView style={styles.content}>
        <Pressable
          style={styles.refreshButton}
          onPress={loadAllData}
        >
          <ThemedText style={styles.refreshButtonText}>🔄 Refresh</ThemedText>
        </Pressable>

        <Pressable
          style={styles.clearButton}
          onPress={clearAllData}
        >
          <ThemedText style={styles.clearButtonText}>🗑️ Clear All</ThemedText>
        </Pressable>

        {Object.keys(storageData).length === 0 ? (
          <ThemedView style={styles.emptyState}>
            <ThemedText style={styles.emptyText}>No data stored</ThemedText>
          </ThemedView>
        ) : (
          Object.entries(storageData).map(([key, value]) => (
            <View key={key} style={styles.dataCard}>
              <ThemedText type="defaultSemiBold" style={styles.keyText}>
                📌 {key}
              </ThemedText>
              <Text style={styles.valueText}>
                {JSON.stringify(value, null, 2)}
              </Text>
            </View>
          ))
        )}

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </Pressable>
      </ThemedView>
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
  content: {
    padding: 16,
    gap: 12,
  },
  refreshButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 8,
  },
  refreshButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  clearButton: {
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },
  clearButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  dataCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  keyText: {
    fontSize: 16,
    color: "#32c7a4",
    marginBottom: 8,
  },
  valueText: {
    fontSize: 12,
    color: "#1f2937",
    fontFamily: "monospace",
    backgroundColor: "#f3f4f6",
    padding: 8,
    borderRadius: 4,
    lineHeight: 18,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#6b7280",
  },
  backButton: {
    backgroundColor: "#252d2c",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
    marginBottom: 40,
  },
  backButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
