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
            tabBarActiveTintColor: "#fff",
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
            name="profile"
            options={{
              tabBarIcon: ({ color, size }) => (
                <Entypo name="user" size={size || 24} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="scaner"
            options={{
              tabBarIcon: ({ color, size }) => (
                <Entypo name="camera" size={size || 24} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="monitoring"
            options={{
              tabBarIcon: ({ color, size }) => (
                <Entypo name="bar-graph" size={size || 24} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="xizmatlar"
            options={{
              tabBarIcon: ({ color, size }) => (
                <Entypo name="tools" size={size || 24} color={color} />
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
