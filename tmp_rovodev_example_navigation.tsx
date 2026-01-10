// ===== Xizmatlar List Sahifasi =====
// app/(tabs)/xizmatlar/index.tsx

import { router } from "expo-router";
import { FlatList, TouchableOpacity, Text } from "react-native";

const xizmatlar = [
  { id: 1, name: "Soliq to'lovi", icon: "💰" },
  { id: 2, name: "Hujjatlar", icon: "📄" },
  { id: 3, name: "Keshbek", icon: "💳" },
];

export default function XizmatlarScreen() {
  return (
    <FlatList
      data={xizmatlar}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={{ padding: 16, backgroundColor: "#1e293bfb", marginBottom: 8 }}
          onPress={() => router.push(`/xizmatlar/${item.id}`)}
          // Yoki qo'shimcha ma'lumot bilan:
          // onPress={() => router.push({
          //   pathname: '/xizmatlar/[id]',
          //   params: { id: item.id, name: item.name, icon: item.icon }
          // })}
        >
          <Text style={{ color: "#fff" }}>
            {item.icon} {item.name}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

// ===== Detail Sahifa =====
// app/(tabs)/xizmatlar/[id].tsx

import { useLocalSearchParams, router } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function XizmatDetail() {
  const { id } = useLocalSearchParams();
  
  // ID ni number ga o'girish
  const xizmatId = parseInt(id as string);
  
  // API dan ma'lumot olish (misol)
  // const { data } = useQuery(['xizmat', xizmatId], () => fetchXizmat(xizmatId));
  
  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#0F1B2B" }}>
      {/* Back button */}
      <TouchableOpacity 
        onPress={() => router.back()}
        style={{ marginBottom: 20 }}
      >
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>
      
      <Text style={{ color: "#fff", fontSize: 24, fontWeight: "bold" }}>
        Xizmat #{xizmatId}
      </Text>
      
      <Text style={{ color: "#9CA3AF", marginTop: 12 }}>
        Bu yerda xizmat tafsilotlari ko'rsatiladi
      </Text>
    </View>
  );
}
