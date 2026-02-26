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

export default function ActiveOrdersScreen() {
  const { orders, collectOrder, deliverOrder } = useOrders();
  const [loading, setLoading] = useState(false);

  const activeOrders = orders.filter((o) =>
    ["accepted", "collected"].includes(o.status),
  );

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

  const handleCollect = (orderId: string) => {
    setLoading(true);
    setTimeout(() => {
      collectOrder(orderId);
      setLoading(false);
      Alert.alert("Success", "Order collected! Head to delivery location.");
    }, 500);
  };

  const handleDeliver = (orderId: string) => {
    setLoading(true);
    setTimeout(() => {
      deliverOrder(orderId);
      setLoading(false);
      Alert.alert("Success", "Order delivered! Thank you.");
    }, 500);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText style={styles.headerEmoji}>🔄</ThemedText>
        <ThemedText style={styles.headerTitle}>Active Orders</ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          {activeOrders.length} order{activeOrders.length !== 1 ? "s" : ""} in
          progress
        </ThemedText>
      </ThemedView>

      {/* Active Orders */}
      {activeOrders.length > 0 ? (
        <ThemedView style={styles.sectionContainer}>
          {activeOrders.map((order) => (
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

              <View style={styles.buttonContainer}>
                {order.status === "accepted" && (
                  <Pressable
                    style={[
                      styles.actionButton,
                      { backgroundColor: "#3b82f6" },
                    ]}
                    onPress={() => handleCollect(order.id)}
                    disabled={loading}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <ThemedText style={styles.buttonText}>
                        Collect Order
                      </ThemedText>
                    )}
                  </Pressable>
                )}

                {order.status === "collected" && (
                  <Pressable
                    style={[
                      styles.actionButton,
                      { backgroundColor: "#10b981" },
                    ]}
                    onPress={() => handleDeliver(order.id)}
                    disabled={loading}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <ThemedText style={styles.buttonText}>
                        ✓ Delivered
                      </ThemedText>
                    )}
                  </Pressable>
                )}
              </View>
            </View>
          ))}
        </ThemedView>
      ) : (
        <ThemedView style={styles.emptyState}>
          <ThemedText style={styles.emptyEmoji}>✨</ThemedText>
          <ThemedText type="subtitle" style={styles.emptyTitle}>
            No Active Orders
          </ThemedText>
          <ThemedText style={styles.emptyText}>
            Check the Available Orders tab to accept new orders!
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
    backgroundColor: "#f59e0b",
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
    color: "#fef3c7",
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
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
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
