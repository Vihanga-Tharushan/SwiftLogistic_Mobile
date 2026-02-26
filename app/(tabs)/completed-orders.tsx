import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useOrders } from "@/contexts/OrderContext";
import { ScrollView, StyleSheet, View } from "react-native";

export default function CompletedOrdersScreen() {
  const { orders } = useOrders();

  const completedOrders = orders.filter((o) => o.status === "delivered");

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

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText style={styles.headerEmoji}>✓</ThemedText>
        <ThemedText style={styles.headerTitle}>Completed Orders</ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          {completedOrders.length} order
          {completedOrders.length !== 1 ? "s" : ""} completed
        </ThemedText>
      </ThemedView>

      {/* Completed Orders */}
      {completedOrders.length > 0 ? (
        <ThemedView style={styles.sectionContainer}>
          {completedOrders.map((order) => (
            <View
              key={order.id}
              style={[styles.orderCard, styles.completedCard]}
            >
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

              <View style={styles.completionBadge}>
                <ThemedText style={styles.completionText}>
                  ✓ Successfully Delivered
                </ThemedText>
              </View>
            </View>
          ))}
        </ThemedView>
      ) : (
        <ThemedView style={styles.emptyState}>
          <ThemedText style={styles.emptyEmoji}>🎉</ThemedText>
          <ThemedText type="subtitle" style={styles.emptyTitle}>
            No Completed Orders Yet
          </ThemedText>
          <ThemedText style={styles.emptyText}>
            Start accepting orders to see your completed deliveries here!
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
    backgroundColor: "#10b981",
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
    color: "#d1fae5",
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
  completedCard: {
    opacity: 0.85,
    borderLeftWidth: 4,
    borderLeftColor: "#10b981",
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
  completionBadge: {
    backgroundColor: "#d1fae5",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  completionText: {
    color: "#059669",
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
