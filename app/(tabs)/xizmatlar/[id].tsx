import API from "@/src/api/APi";
import { Iuser } from "@/src/types";
import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

const XizmatlarDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: detailsXizmatlar, isLoading } = useQuery<Iuser>({
    queryKey: ["xizmatlarDetail", id],
    queryFn: () => API.get(`/users/${id}`).then((res) => res.data),
  });

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator
          size="large"
          color="#0cc3b7"
          style={{ marginTop: 50 }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
            <Text style={styles.backText}>Orqaga</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerCard}>
          <View style={styles.userInfoHeader}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitial}>
                {detailsXizmatlar?.username?.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.userTextContainer}>
              <Text style={styles.username}>{detailsXizmatlar?.username}</Text>
              <View style={styles.idBadge}>
                <MaterialIcons name="fingerprint" size={14} color="#0cc3b7" />
                <Text style={styles.idText}>ID: {id}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aloqa ma'lumotlari</Text>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="email" size={20} color="#0cc3b7" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>
                  {detailsXizmatlar?.email || "—"}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="phone" size={20} color="#0cc3b7" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.label}>Telefon</Text>
                <Text style={styles.value}>
                  {detailsXizmatlar?.phone || "—"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Manzil</Text>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <Ionicons name="location" size={20} color="#0cc3b7" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.label}>Shahar</Text>
                <Text style={styles.value}>
                  {detailsXizmatlar?.address?.city || "—"}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="place" size={20} color="#0cc3b7" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.label}>Ko'cha</Text>
                <Text style={styles.value}>
                  {detailsXizmatlar?.address?.street || "—"}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <FontAwesome5 name="map-marked-alt" size={18} color="#0cc3b7" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.label}>Zip kod</Text>
                <Text style={styles.value}>
                  {detailsXizmatlar?.address?.zipcode || "—"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lokatsiya</Text>

          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: parseFloat(
                  detailsXizmatlar?.address?.geo?.lat || "41.3111"
                ),
                longitude: parseFloat(
                  detailsXizmatlar?.address?.geo?.lng || "69.2797"
                ),
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              }}
            >
              <Marker
                coordinate={{
                  latitude: parseFloat(
                    detailsXizmatlar?.address?.geo?.lat || "41.3111"
                  ),
                  longitude: parseFloat(
                    detailsXizmatlar?.address?.geo?.lng || "69.2797"
                  ),
                }}
                title={detailsXizmatlar?.username}
                description={`${detailsXizmatlar?.address?.street}, ${detailsXizmatlar?.address?.city}`}
              />
            </MapView>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="my-location" size={20} color="#0cc3b7" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.label}>Koordinatalar</Text>
                <Text style={styles.value}>
                  {detailsXizmatlar?.address?.geo?.lat || "—"}{" "}
                  {detailsXizmatlar?.address?.geo?.lng || "—"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F1B2B",
  },
  header: {
    padding: 16,
    paddingTop: 8,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  headerCard: {
    backgroundColor: "#1e293bfb",
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
  },
  userInfoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  avatarCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#0cc3b7",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#0cc3b730",
  },
  avatarInitial: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  userTextContainer: {
    flex: 1,
  },
  username: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  idBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#0F1B2B",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  idText: {
    fontSize: 13,
    color: "#0cc3b7",
    fontWeight: "600",
  },
  section: {
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: "#1e293bfb",
    borderRadius: 16,
    padding: 16,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#0F1B2B",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 4,
  },
  value: {
    fontSize: 15,
    color: "#fff",
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginHorizontal: 12,
  },
  mapContainer: {
    backgroundColor: "#1e293bfb",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 12,
    height: 250,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});

export default XizmatlarDetail;
