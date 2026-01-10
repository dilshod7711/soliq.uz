import {
  FontAwesome,
  FontAwesome5,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import Entypo from "@expo/vector-icons/Entypo";
import { Tabs } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

function TabsLayout() {
  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarShowLabel: false,
            tabBarActiveTintColor: "#0cc3b7",
            tabBarInactiveTintColor: "#9CA3AF",
            tabBarStyle: {
              backgroundColor: "#1e293bfb",
              borderTopWidth: 0,
              position: "absolute",
              bottom: 20,
              left: 10,
              right: 10,
              borderRadius: 15,
              height: 60,
              paddingTop: 10,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              tabBarIcon: ({ color, size }) => (
                <Entypo name="home" size={size || 24} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="profile/index"
            options={{
              tabBarIcon: ({ color, size }) => (
                <FontAwesome
                  name="user-circle-o"
                  size={size || 24}
                  color={color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="scaner/index"
            options={{
              tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                  name="qrcode-scan"
                  size={size || 24}
                  color={color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="monitoring/index"
            options={{
              tabBarIcon: ({ color, size }) => (
                <FontAwesome5
                  name="watchman-monitoring"
                  size={size || 24}
                  color={color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="xizmatlar/index"
            options={{
              tabBarIcon: ({ color, size }) => (
                <MaterialIcons
                  name="medical-services"
                  size={size || 24}
                  color={color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="xizmatlar/[id]"
            options={{
              href: null,
            }}
          />
        </Tabs>
      </SafeAreaView>
    </>
  );
}
export default TabsLayout;
