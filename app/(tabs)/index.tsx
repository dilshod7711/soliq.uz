import { FontAwesome5 } from "@expo/vector-icons";
import Entypo from "@expo/vector-icons/Entypo";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import { DrawerActions } from "@react-navigation/native";

import { useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation();

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0a111a" }}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 70 }}
      >
        {/* ================================== */}
        <View style={styles.container}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View style={styles.headerStyle}>
              <TouchableOpacity 
                style={styles.buttonStyle}
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
              >
                <Entypo name="menu" size={24} color="white" />
              </TouchableOpacity>
              <View>
                <Text style={{ color: "white", fontWeight: "bold" }}>
                  DILSHODJON
                </Text>
                <Text style={{ color: "white" }}>ID 20072007</Text>
              </View>
            </View>

            <View style={styles.notificationStyle}>
              <EvilIcons name="search" size={28} color="white" />
              <Ionicons name="notifications" size={24} color="white" />
            </View>
          </View>

          <View
            style={{
              flexDirection: "column",
              gap: 6,
              alignItems: "center",
              justifyContent: "center",
              marginTop: 20,
            }}
          >
            <Text style={{ color: "#ffffff" }}>Jami hisiblangan</Text>
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 22 }}>
              102 290
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginTop: 20 }}
          >
            <View style={{ flexDirection: "row", gap: 20 }}>
              <View style={styles.boxStyle}>
                <Text style={styles.boxText}>Jarayonda</Text>
                <Text style={{ color: "#8b8cf7f9", fontWeight: "bold" }}>
                  26 961
                </Text>
              </View>

              <View style={styles.boxStyle}>
                <Text style={styles.boxText}>Hamyonda</Text>
                <Text style={{ color: "#1bbbdff7", fontWeight: "bold" }}>
                  0
                </Text>
              </View>

              <View style={styles.boxStyle}>
                <Text style={styles.boxText}>Tasdiqlangan</Text>
                <Text style={{ color: "#56df1bf7", fontWeight: "bold" }}>
                  75 328
                </Text>
              </View>

              <View style={styles.boxStyle}>
                <Text style={styles.boxText}>To'langan</Text>
                <Text style={{ color: "#f79131ff", fontWeight: "bold" }}>
                  75 328
                </Text>
              </View>
            </View>
          </ScrollView>

          {/* ============================ */}
          <View style={styles.positionDoira}>
            <View style={styles.doiraStylaInIcons}>
              <MaterialCommunityIcons
                name="hand-coin"
                size={22}
                color="#9CA3AF"
              />
            </View>
            <View style={styles.doiraStylaInIcons}>
              <FontAwesome5 name="handshake" size={20} color="#9CA3AF" />
            </View>
            <View style={styles.doiraStylaInIcons}>
              <FontAwesome5 name="credit-card" size={18} color="#9CA3AF" />
            </View>
          </View>
        </View>

        {/* ============================ */}
        <View
          style={{
            marginTop: 40,
            paddingHorizontal: 12,
            padding: 12,
          }}
        >
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 14 }}>Xizmatlar</Text>
            <Text style={{ color: "#fff", fontSize: 14 }}>Hammasi</Text>
          </View>
          <View style={styles.ParentCardsStyle}>
            <View style={styles.cardsStyle}>
              <FontAwesome5
                name="file-invoice-dollar"
                size={20}
                color="#0cc3b7"
              />
              <Text style={styles.cardsTextStyle}>Soliqlarim</Text>
            </View>
            <View style={styles.cardsStyle}>
              <FontAwesome5 name="gift" size={20} color="#0cc3b7" />
              <Text style={styles.cardsTextStyle}>Keshbek va imtiyozlar</Text>
            </View>
            <View style={styles.cardsStyle}>
              <FontAwesome5 name="handshake" size={20} color="#0cc3b7" />
              <Text style={styles.cardsTextStyle}>Soliq hamkor</Text>
            </View>
            <View style={styles.cardsStyle}>
              <FontAwesome5 name="chart-line" size={20} color="#0cc3b7" />
              <Text style={styles.cardsTextStyle}>Barqarorlik reytingi</Text>
            </View>
            <View style={styles.cardsStyle}>
              <FontAwesome5 name="home" size={20} color="#0cc3b7" />
              <Text style={styles.cardsTextStyle}>Mening uyim</Text>
            </View>
            <View style={styles.cardsStyle}>
              <FontAwesome5 name="briefcase" size={20} color="#0cc3b7" />
              <Text style={styles.cardsTextStyle}>"Soliq" beznes</Text>
            </View>
            <View style={styles.cardsStyle}>
              <FontAwesome5 name="user-tie" size={20} color="#0cc3b7" />
              <Text style={styles.cardsTextStyle}>Persolan xizmatlar</Text>
            </View>
            <View style={styles.cardsStyle}>
              <FontAwesome5 name="cash-register" size={20} color="#0cc3b7" />
              <Text style={styles.cardsTextStyle}>To'lovlar</Text>
            </View>
            <View style={styles.cardsStyle}>
              <FontAwesome5
                name="exclamation-circle"
                size={18}
                color="#0cc3b7"
              />
              <Text style={styles.cardsTextStyle}>Mening jarimalarim</Text>
            </View>
          </View>
        </View>
        {/* ============================ */}
        <View style={{ marginTop: 20, padding: 12 }}>
          <Text style={{ color: "#fff", fontSize: 14 }}>Tavsiya etiladi</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 10 }}
          >
            <View style={{ flexDirection: "row" }}>
              <View style={[styles.tavsiyaBox, { marginRight: 10 }]}>
                <View style={styles.tavsiyaDiora}>
                  <FontAwesome5 name="mobile-alt" size={24} color="#0cc3b75c" />
                </View>
                <Text style={styles.tavsiyaTextStyle}>Mobil operatorlar</Text>
              </View>

              <View style={[styles.tavsiyaBox, { marginRight: 10 }]}>
                <View style={styles.tavsiyaDiora}>
                  <FontAwesome5
                    name="plane-departure"
                    size={24}
                    color="#0cc3b75c"
                  />
                </View>
                <Text
                  style={styles.tavsiyaTextStyle}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  Xorijga {"\n"}chiqish cheklovini aniqlash
                </Text>
              </View>

              <View style={[styles.tavsiyaBox, { marginRight: 10 }]}>
                <View style={styles.tavsiyaDiora}>
                  <FontAwesome5
                    name="fingerprint"
                    size={24}
                    color="#0cc3b75c"
                  />
                </View>
                <Text style={styles.tavsiyaTextStyle}>
                  Elektron raqamli imzo
                </Text>
              </View>

              <View style={[styles.tavsiyaBox, { marginRight: 10 }]}>
                <View style={styles.tavsiyaDiora}>
                  <FontAwesome5
                    name="cash-register"
                    size={24}
                    color="#0cc3b75c"
                  />
                </View>
                <Text
                  style={styles.tavsiyaTextStyle}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  Fiskal {"\n"}mudul uchun to'lov
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* /================= */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: "#1e293baf",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingBottom: 70,
  },

  headerStyle: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },

  buttonStyle: {
    backgroundColor: "#0F1B2B",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#0F1B2B",
  },

  notificationStyle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },

  boxStyle: {
    backgroundColor: "#0F1B2B",
    width: 130,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    gap: 4,
  },

  boxText: {
    color: "#ffffffbb",
  },

  doiraStylaInIcons: {
    width: 55,
    height: 55,
    color: "#fff",
    borderColor: "#ffffff74",
    borderWidth: 0.3,
    borderRadius: 50,

    alignItems: "center",
    justifyContent: "center",
  },
  BottomDioraStyle: {
    width: 55,
    height: 55,
    color: "#fff",

    alignItems: "center",
    justifyContent: "center",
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

  positionDoira: {
    position: "absolute",
    bottom: -30,
    left: "50%",
    transform: [{ translateX: -105 }],
    width: 230,
    flexDirection: "row",
    justifyContent: "center",
    gap: 14,
    padding: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#1e293baf",
    backgroundColor: "#1e293bfb",
    zIndex: 40,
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
  cardsStyle: {
    backgroundColor: "#1e293bfb",
    width: 125,
    height: 100,
    borderRadius: 12,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    padding: 8,
  },
  cardsTextStyle: {
    color: "#fff",
    fontSize: 12,
    textAlign: "center",
    fontWeight: "bold",
  },
  ParentCardsStyle: {
    marginTop: 10,
    display: "flex",
    flexWrap: "wrap",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  tavsiyaBox: {
    backgroundColor: "#1e293bfb",
    width: 110,
    height: 110,
    borderRadius: 16,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: 8,
    marginTop: 10,
    paddingLeft: 10,
  },
  tavsiyaTextStyle: {
    color: "#fff",
    fontSize: 12,
    padding: 2,
    fontWeight: "bold",
  },
  tavsiyaDiora: {
    width: 45,
    height: 45,
    color: "#fff",
    borderRadius: 30,
    borderWidth: 0.3,
    borderColor: "#f5eeee7b",
    alignItems: "center",
    justifyContent: "center",
  },
});
