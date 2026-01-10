import { Stack } from "expo-router";
import { StatusBar } from "react-native";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function RootLayout() {
  const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
            }}
          />
        </Stack>
        <StatusBar backgroundColor={"#000000f3"} />
      </QueryClientProvider>
    </>
  );
}
