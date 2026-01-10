import API from "@/src/api/APi";
import { Iuser } from "@/src/types";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { useQuery } from "@tanstack/react-query";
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
    "Xodimlar uchun",
  ];

  const { data: users } = useQuery<Iuser[]>({
    queryKey: ["user"],
    queryFn: () => API.get("/users").then((res) => res.data),
  });
  console.log(users);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F1B2B",
    padding: 12,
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
  },
  xizmatFilter: {
    backgroundColor: "#1e293bfb",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 80,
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
});

export default XizmatlarScreen;
