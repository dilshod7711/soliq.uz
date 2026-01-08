import {
  Entypo,
  FontAwesome,
  FontAwesome5,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";
function BottomTab() {
  const navigate = useRouter();
  return (
    <>
      <View style={styles.BottomTab}>
        <View style={styles.BottomDioraStyle}>
          <TouchableOpacity onPress={() => navigate.push("/")}>
            <Entypo name="home" size={24} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
        <View style={styles.BottomDioraStyle}>
          <FontAwesome name="user-circle-o" size={24} color="#9CA3AF" />
        </View>
        <View style={styles.doiraStylaInIconsScan}>
          <MaterialCommunityIcons
            name="qrcode-scan"
            size={24}
            color="#9CA3AF"
          />
        </View>
        <View style={styles.BottomDioraStyle}>
          <TouchableOpacity onPress={() => navigate.push("/monitoring")}>
            <FontAwesome5
              name="watchman-monitoring"
              size={24}
              color="#9CA3AF"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.BottomDioraStyle}>
          <MaterialIcons name="medical-services" size={24} color="#9CA3AF" />
        </View>
      </View>
    </>
  );
}

export default BottomTab;

const styles = StyleSheet.create({
  BottomDioraStyle: {
    width: 55,
    height: 55,
    color: "#fff",

    alignItems: "center",
    justifyContent: "center",
  },
  BottomTab: {
    position: "absolute",
    bottom: 20,
    left: "50%",
    transform: [{ translateX: -200 }],
    width: 400,
    flexDirection: "row",
    alignItems: "center",
    display: "flex",
    gap: 25,
    padding: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#1e293baf",
    backgroundColor: "#1e293bfb",
    zIndex: 100,
  },
  doiraStylaInIconsScan: {
    width: 55,
    height: 55,
    color: "#fff",
    borderRadius: 50,
    backgroundColor: "#0cc3b75c",
    alignItems: "center",
    justifyContent: "center",
  },
});
