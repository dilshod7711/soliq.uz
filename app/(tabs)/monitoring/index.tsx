import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MonitoringScreen = () => {
  const TransactionItem = ({ title, amount, time }: any) => (
    <TouchableOpacity style={styles.transactionCard}>
      <View style={styles.leftSection}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="hand-coin" size={24} color="#fff" />
        </View>
        <Text style={styles.transactionTitle}>{title}</Text>
      </View>
      <View style={styles.rightSection}>
        <Text style={styles.timeText}>{time}</Text>
        <Text style={styles.amountText}>+{amount} so'm</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>Monitoring</Text>
        <TouchableOpacity>
          <Feather name="sliders" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.statsRow}>
          <View style={[styles.statItem, styles.leftRadius]}>
            <View style={styles.statLabelRow}>
              <Ionicons
                name="arrow-down-circle-outline"
                size={14}
                color="#51cb14"
              />
              <Text style={[styles.statLabel, { color: "#51cb14" }]}>
                Kirim
              </Text>
            </View>
            <Text style={[styles.statValue, { color: "#51cb14" }]}>75 328</Text>
          </View>

          <View style={styles.statItem}>
            <View style={styles.statLabelRow}>
              <Ionicons
                name="arrow-up-circle-outline"
                size={14}
                color="#f02929"
              />
              <Text style={[styles.statLabel, { color: "#f02929" }]}>
                Chiqim
              </Text>
            </View>
            <Text style={[styles.statValue, { color: "#f02929" }]}>0</Text>
          </View>

          <View style={[styles.statItem, styles.rightRadius]}>
            <View style={styles.statLabelRow}>
              <Ionicons
                name="ellipsis-horizontal-circle-outline"
                size={14}
                color="#2b6adf"
              />
              <Text style={[styles.statLabel, { color: "#2b6adf" }]}>
                Amallar
              </Text>
            </View>
            <Text style={[styles.statValue, { color: "#2b6adf" }]}>0</Text>
          </View>
        </View>

        {/* Ro'yxat boshlanishi */}
        <View style={styles.dateGroup}>
          <Text style={styles.dateHeader}>26 Dekabr 2025</Text>
          <TransactionItem title="Keshbek" amount="15 735.55" time="22:16" />
        </View>

        <View style={styles.dateGroup}>
          <Text style={styles.dateHeader}>26 Noyabr 2025</Text>
          <TransactionItem title="Keshbek" amount="14 654.95" time="00:44" />
        </View>

        <View style={styles.dateGroup}>
          <Text style={styles.dateHeader}>21 Noyabr 2025</Text>
          <TransactionItem title="Keshbek" amount="44 937.64" time="18:27" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a111a",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 20,
    marginBottom: 30,
    gap: 1,
  },
  statItem: {
    flex: 1,
    height: 75,
    backgroundColor: "#141d26",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "#ffffff10",
  },
  leftRadius: { borderTopLeftRadius: 14, borderBottomLeftRadius: 14 },
  rightRadius: { borderTopRightRadius: 14, borderBottomRightRadius: 14 },
  statLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 4,
  },
  statLabel: { fontSize: 13 },
  statValue: { fontSize: 16, fontWeight: "bold" },

  dateGroup: { marginTop: 20 },
  dateHeader: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },

  transactionCard: {
    backgroundColor: "#141d26",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftSection: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#51cb14",
    alignItems: "center",
    justifyContent: "center",
  },
  transactionTitle: { color: "#fff", fontSize: 16, fontWeight: "500" },
  rightSection: { alignItems: "flex-end", gap: 4 },
  timeText: { color: "#666", fontSize: 12 },
  amountText: { color: "#51cb14", fontSize: 15, fontWeight: "bold" },
});

export default MonitoringScreen;
