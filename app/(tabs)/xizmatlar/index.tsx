import API from "@/src/api/APi";
import { Iuser } from "@/src/types";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const XizmatlarScreen = () => {
  const [activeFilter, setActiveFilter] = useState("Hammasi");
  const filters = [
    "Hammasi",
    "Soliqlarim",
    "Keshbek va imtiyozlar",
    "Personal xizmatlar",
    "Umumiy xizmatlar",
    "To'lovlar ",
    "Xodim uchun",
  ];

  const { data: users } = useQuery<Iuser[]>({
    queryKey: ["user"],
    queryFn: () => API.get("/users").then((res) => res.data),
  });
  console.log(users);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View>
          <Text style={styles.xizmatText}>Xizmatlar</Text>

          <View style={styles.searchContainer}>
            <EvilIcons
              name="search"
              size={24}
              color="#9CA3AF"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.XizmatInput}
              placeholder="Xizmatlarni qidirish"
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScrollContent}
          >
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.xizmatFilter,
                  activeFilter === filter && styles.xizmatFilterActive,
                ]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    activeFilter === filter && styles.filterTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Soliqlarim</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{users?.length || 0}</Text>
            </View>
          </View>

          <View style={styles.xizmatlarCardParent}>
            {users?.slice(2, 7).map((user) => (
              <TouchableOpacity
                onPress={() => router.push(`/xizmatlar/${user.id}`)}
                style={styles.xizmatlarCard}
                key={user.id}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    color: "#ffffffd9",
                  }}
                >
                  {user?.username}
                </Text>
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: "bold",
                    color: "#ffffff7c",
                  }}
                >
                  {user?.email}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Keshbek va imtiyozlar</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{6}</Text>
            </View>
          </View>

          <View style={styles.xizmatlarCardParent}>
            {users?.slice(2, 8).map((user) => (
              <TouchableOpacity
                onPress={() => router.push(`/xizmatlar/${user.id}`)}
                style={styles.xizmatlarCard}
                key={user.id}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "bold",
                    color: "#ffffffd9",
                  }}
                >
                  {user?.address?.city}
                </Text>
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: "bold",
                    color: "#ffffff7c",
                  }}
                >
                  {user?.address?.street}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F1B2B",
  },
  scrollContent: {
    padding: 12,
    paddingBottom: 100,
  },
  xizmatText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293bfb",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  XizmatInput: {
    flex: 1,
    height: 55,
    color: "#fff",
    fontSize: 16,
  },
  filterScrollContent: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  xizmatFilter: {
    backgroundColor: "#1e293bfb",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  xizmatFilterActive: {
    backgroundColor: "#fff",
  },
  filterText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  filterTextActive: {
    color: "#1e293bfb",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 12,
    gap: 8,
  },
  sectionTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  badge: {
    backgroundColor: "#1e293bfb",
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  xizmatlarCard: {
    minWidth: 120,
    height: 120,
    backgroundColor: "#1e293bfb",
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  xizmatlarCardParent: {
    flexWrap: "wrap",
    flexDirection: "row",
    gap: 8,
  },
});

export default XizmatlarScreen;
