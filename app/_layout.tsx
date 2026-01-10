import { FontAwesome5 } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CustomDrawer from "../src/components/CustomDrawer";

export default function RootLayout() {
  const queryClient = new QueryClient();
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <StatusBar backgroundColor={"#1e293bff"} />
        <Drawer
          drawerContent={(props) => <CustomDrawer {...props} />}
          screenOptions={{
            headerShown: false,
            drawerStyle: {
              backgroundColor: "#0a111a",
              width: 280,
            },
            drawerActiveTintColor: "#0cc3b7",
            drawerInactiveTintColor: "#9CA3AF",
            drawerLabelStyle: {
              fontSize: 15,
              fontWeight: "600",
            },
            overlayColor: "rgba(0, 0, 0, 0.5)",
          }}
        >
          <Drawer.Screen
            name="(tabs)"
            options={{
              drawerLabel: "Bosh sahifa",
              title: "Soliq.uz",
              drawerIcon: ({ color, size }) => (
                <FontAwesome5 name="home" size={20} color={color} />
              ),
            }}
          />
        </Drawer>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
