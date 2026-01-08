import BottomTab from "@/src/components/bottomTab";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Monitoring = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0F1B2B", padding: 12 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View>
          <Text
            style={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: 16,
              color: "#fff",
            }}
          >
            Monitoring
          </Text>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <View
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                width: 120,
                height: 70,
                backgroundColor: "#1e293bfb",
                marginTop: 20,
                alignItems: "center",
                justifyContent: "center",
                borderTopLeftRadius: 14,
                borderBottomLeftRadius: 14,
              }}
            >
              <Text style={{ color: "#51cb14ff" }}>Kirim</Text>
              <Text
                style={{ color: "#51cb14ff", fontWeight: "bold", fontSize: 15 }}
              >
                75 328
              </Text>
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                width: 120,
                height: 70,
                backgroundColor: "#1e293bfb",
                marginTop: 20,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "#f02929ff" }}>Chiqim</Text>
              <Text
                style={{ color: "#f02929ff", fontWeight: "bold", fontSize: 15 }}
              >
                0
              </Text>
            </View>{" "}
            <View
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                width: 120,
                height: 70,
                backgroundColor: "#1e293bfb",
                marginTop: 20,
                alignItems: "center",
                justifyContent: "center",
                borderTopRightRadius: 14,
                borderBottomRightRadius: 14,
              }}
            >
              <Text style={{ color: "#2b6adfff", fontSize: 14 }}>Amallar</Text>
              <Text
                style={{ color: "#2b6adfff", fontWeight: "bold", fontSize: 15 }}
              >
                0
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomTab />
    </SafeAreaView>
  );
};

export default Monitoring;
