import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useOrders } from "@/contexts/OrderContext";
import { ScrollView, StyleSheet, View } from "react-native";

export default function HomeScreen() {
  const { orders } = useOrders();

  // Get delivery locations from active and completed orders
  const activeOrders = orders.filter(
    (o) => o.status === "accepted" || o.status === "collected",
  );
  const completedOrders = orders.filter((o) => o.status === "delivered");

  // Group deliveries by location
  const deliveryLocations: { [key: string]: number } = {};
  [...activeOrders, ...completedOrders].forEach((order) => {
    const location = order.deliveryLocation.split(",")[0]; // Get city name
    deliveryLocations[location] = (deliveryLocations[location] || 0) + 1;
  });

  const routeStops = Object.entries(deliveryLocations).map(
    ([location, count]) => ({
      location,
      count,
    }),
  );

  const totalDeliveries = activeOrders.length + completedOrders.length;
  const completedDeliveries = completedOrders.length;
  const remainingDeliveries = activeOrders.length;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText style={styles.headerEmoji}>🚚</ThemedText>
        <ThemedText style={styles.headerTitle}>SwiftLogistics</ThemedText>
        <ThemedText style={styles.headerSubtitle}>Daily Route</ThemedText>
      </ThemedView>

      {/* Today's Route Summary */}
      <ThemedView style={styles.summaryContainer}>
        <ThemedText style={styles.summaryTitle}>Today's Journey</ThemedText>

        {/* Route Steps */}
        <View style={styles.routeSteps}>
          {/* Step 1: Go to Warehouse */}
          <View style={styles.step}>
            <View style={[styles.stepNumber, { backgroundColor: "#32c7a4" }]}>
              <ThemedText style={styles.stepNumberText}>1</ThemedText>
            </View>
            <View style={styles.stepContent}>
              <ThemedText style={styles.stepTitle}>Go to Warehouse</ThemedText>
              <ThemedText style={styles.stepDescription}>
                Central Warehouse, Main St
              </ThemedText>
            </View>
          </View>

          {/* Step 2: Get Orders */}
          <View style={styles.step}>
            <View style={[styles.stepNumber, { backgroundColor: "#f59e0b" }]}>
              <ThemedText style={styles.stepNumberText}>2</ThemedText>
            </View>
            <View style={styles.stepContent}>
              <ThemedText style={styles.stepTitle}>Get the Orders</ThemedText>
              <ThemedText style={styles.stepDescription}>
                {remainingDeliveries > 0
                  ? `${remainingDeliveries} order${remainingDeliveries !== 1 ? "s" : ""} to collect`
                  : "All orders collected"}
              </ThemedText>
            </View>
          </View>

          {/* Step 3: Deliveries */}
          <View style={styles.step}>
            <View style={[styles.stepNumber, { backgroundColor: "#3b82f6" }]}>
              <ThemedText style={styles.stepNumberText}>3</ThemedText>
            </View>
            <View style={styles.stepContent}>
              <ThemedText style={styles.stepTitle}>Start Deliveries</ThemedText>
              <ThemedText style={styles.stepDescription}>
                {totalDeliveries} deliveries scheduled
              </ThemedText>
            </View>
          </View>
        </View>
      </ThemedView>

      {/* Route Stops */}
      {routeStops.length > 0 && (
        <ThemedView style={styles.stopsContainer}>
          <ThemedText style={styles.stopsTitle}>📍 Delivery Stops</ThemedText>

          {routeStops.map((stop, index) => {
            const isCompleted =
              completedDeliveries > 0 &&
              index < routeStops.length - remainingDeliveries;
            return (
              <View
                key={index}
                style={[
                  styles.stopCard,
                  { borderLeftColor: isCompleted ? "#10b981" : "#32c7a4" },
                ]}
              >
                <View style={styles.stopHeader}>
                  <View style={styles.stopNumber}>
                    <ThemedText style={styles.stopNumberText}>
                      {index + 1}
                    </ThemedText>
                  </View>
                  <View style={styles.stopInfo}>
                    <ThemedText style={styles.stopName}>
                      {stop.location}
                    </ThemedText>
                    <ThemedText style={styles.stopCount}>
                      {stop.count} delivery{stop.count !== 1 ? "s" : ""}
                    </ThemedText>
                  </View>
                  <View
                    style={[
                      styles.statusIndicator,
                      { backgroundColor: isCompleted ? "#10b981" : "#fbbf24" },
                    ]}
                  >
                    <ThemedText style={styles.statusText}>
                      {isCompleted ? "✓" : "→"}
                    </ThemedText>
                  </View>
                </View>
              </View>
            );
          })}
        </ThemedView>
      )}

      {/* Progress Stats */}
      <ThemedView style={styles.progressContainer}>
        <ThemedText style={styles.progressTitle}>Progress Today</ThemedText>

        <View style={styles.progressStats}>
          <View style={styles.progressCard}>
            <ThemedText style={styles.progressValue}>
              {completedDeliveries}
            </ThemedText>
            <ThemedText style={styles.progressLabel}>Completed</ThemedText>
          </View>
          <View style={styles.progressCard}>
            <ThemedText style={styles.progressValue}>
              {remainingDeliveries}
            </ThemedText>
            <ThemedText style={styles.progressLabel}>Remaining</ThemedText>
          </View>
          <View style={styles.progressCard}>
            <ThemedText style={styles.progressValue}>
              {totalDeliveries}
            </ThemedText>
            <ThemedText style={styles.progressLabel}>Total</ThemedText>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${
                  totalDeliveries > 0
                    ? (completedDeliveries / totalDeliveries) * 100
                    : 0
                }%`,
              },
            ]}
          />
        </View>
        <ThemedText style={styles.progressPercentage}>
          {totalDeliveries > 0
            ? Math.round((completedDeliveries / totalDeliveries) * 100)
            : 0}
          % Complete
        </ThemedText>
      </ThemedView>

      {/* Quick Tips */}
      <ThemedView style={styles.tipsContainer}>
        <ThemedText style={styles.tipsTitle}>💡 Quick Tips</ThemedText>
        <View style={styles.tip}>
          <ThemedText style={styles.tipBullet}>•</ThemedText>
          <ThemedText style={styles.tipText}>
            Check "Available Orders" tab to accept new orders
          </ThemedText>
        </View>
        <View style={styles.tip}>
          <ThemedText style={styles.tipBullet}>•</ThemedText>
          <ThemedText style={styles.tipText}>
            Use "Active Orders" to manage current deliveries
          </ThemedText>
        </View>
        <View style={styles.tip}>
          <ThemedText style={styles.tipBullet}>•</ThemedText>
          <ThemedText style={styles.tipText}>
            View completed deliveries in "Completed" tab
          </ThemedText>
        </View>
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
  headerSubtitle: {
    fontSize: 14,
    color: "#e0e7ff",
  },
  summaryContainer: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    gap: 16,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#252d2c",
  },
  routeSteps: {
    gap: 16,
  },
  step: {
    flexDirection: "row",
    gap: 16,
    alignItems: "flex-start",
  },
  stepNumber: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  stepNumberText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  stepContent: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#252d2c",
  },
  stepDescription: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 4,
  },
  stopsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 12,
  },
  stopsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#252d2c",
    marginBottom: 8,
  },
  stopCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  stopHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  stopNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f9ff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#32c7a4",
  },
  stopNumberText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#32c7a4",
  },
  stopInfo: {
    flex: 1,
  },
  stopName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#252d2c",
  },
  stopCount: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 4,
  },
  statusIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  statusText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  progressContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: "#fff",
    marginHorizontal: 16,
    borderRadius: 12,
    gap: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#252d2c",
  },
  progressStats: {
    flexDirection: "row",
    gap: 12,
  },
  progressCard: {
    flex: 1,
    backgroundColor: "#f9fafb",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  progressValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#32c7a4",
  },
  progressLabel: {
    fontSize: 12,
    color: "#6b7280",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#e5e7eb",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#10b981",
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: "600",
    color: "#252d2c",
    textAlign: "center",
  },
  tipsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 12,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#252d2c",
  },
  tip: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#32c7a4",
  },
  tipBullet: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#32c7a4",
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: "#374151",
  },
});
