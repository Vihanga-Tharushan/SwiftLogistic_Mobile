import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useOrders } from "@/contexts/OrderContext";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

export default function HomeScreen() {
  const { orders, acceptOrder } = useOrders();
  const [loading, setLoading] = useState(false);

  const availableOrders = orders.filter((o) => o.status === "available");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "#32c7a4";
      case "accepted":
        return "#f59e0b";
      case "collected":
        return "#3b82f6";
      case "delivered":
        return "#10b981";
      default:
        return "#6b7280";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "available":
        return "Available";
      case "accepted":
        return "Accepted";
      case "collected":
        return "Collected";
      case "delivered":
        return "Delivered";
      default:
        return status;
    }
  };

  const handleAccept = (orderId: string) => {
    setLoading(true);
    setTimeout(() => {
      acceptOrder(orderId);
      setLoading(false);
      Alert.alert("Success", "Order accepted! Go to warehouse to collect.");
    }, 500);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText style={styles.headerEmoji}>📦</ThemedText>
        <ThemedText style={styles.headerTitle}>Available Orders</ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          {availableOrders.length} order
          {availableOrders.length !== 1 ? "s" : ""} waiting
        </ThemedText>
      </ThemedView>

      {/* Available Orders */}
      {availableOrders.length > 0 ? (
        <ThemedView style={styles.sectionContainer}>
          {availableOrders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <ThemedText type="defaultSemiBold" style={styles.orderNumber}>
                  {order.orderNumber}
                </ThemedText>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: getStatusColor(order.status),
                    },
                  ]}
                >
                  <ThemedText style={styles.statusText}>
                    {getStatusLabel(order.status)}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.orderDetails}>
                <ThemedText style={styles.detailLabel}>📍 Pickup:</ThemedText>
                <ThemedText style={styles.detailText}>
                  {order.pickupLocation}
                </ThemedText>
                <ThemedText style={styles.detailLabel}>🏠 Delivery:</ThemedText>
                <ThemedText style={styles.detailText}>
                  {order.deliveryLocation}
                </ThemedText>
              </View>

              <View style={styles.orderInfo}>
                <ThemedText style={styles.infoText}>
                  👤 {order.customerName}
                </ThemedText>
                <ThemedText style={styles.infoText}>
                  📦 Items: {order.items}
                </ThemedText>
                <ThemedText style={styles.infoText}>
                  📏 Distance: {order.distance}
                </ThemedText>
              </View>

              <Pressable
                style={[styles.actionButton, { backgroundColor: "#32c7a4" }]}
                onPress={() => handleAccept(order.id)}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <ThemedText style={styles.buttonText}>
                    Accept Order
                  </ThemedText>
                )}
              </Pressable>
            </View>
          ))}
        </ThemedView>
      ) : (
        <ThemedView style={styles.emptyState}>
          <ThemedText style={styles.emptyEmoji}>😊</ThemedText>
          <ThemedText type="subtitle" style={styles.emptyTitle}>
            No Available Orders
          </ThemedText>
          <ThemedText style={styles.emptyText}>
            Check the Active Orders tab to see orders you're working on!
          </ThemedText>
        </ThemedView>
      )}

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
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#e0e7ff",
  },
  sectionContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  orderCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    gap: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderNumber: {
    fontSize: 16,
    color: "#252d2c",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  orderDetails: {
    gap: 8,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b7280",
  },
  detailText: {
    fontSize: 14,
    color: "#1f2937",
    marginLeft: 16,
    marginTop: -6,
  },
  orderInfo: {
    gap: 6,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingHorizontal: 0,
  },
  infoText: {
    fontSize: 13,
    color: "#374151",
  },
  actionButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    gap: 16,
  },
  emptyEmoji: {
    fontSize: 64,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  emptyText: {
    fontSize: 14,
    color: "#6b7280",
  },
});
