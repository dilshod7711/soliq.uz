import { Ionicons } from "@expo/vector-icons";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CustomDrawer = (props: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileArea}>
          <Image
            source={require("../../assets/images/me.jpeg")}
            style={styles.avatar}
          />
          <Text style={styles.userName}>
            UMBAROV DILSHODJON FAXRIDDIN O'G'LI
          </Text>
          <Text style={styles.userPhone}>+998904471907</Text>
          <Text style={styles.userId}>ID: 2007190</Text>
        </View>
      </View>

      <DrawerContentScrollView {...props} showsVerticalScrollIndicator={false}>
        <View style={styles.menuContainer}>
          <MenuItem icon="settings-outline" label="Sozlamalar" />
          <View style={styles.line} />

          <MenuItem icon="information-circle-outline" label="Dastur haqida" />
          <View style={styles.line} />

          <MenuItem icon="share-social-outline" label="Do'stga ulashish" />
          <View style={styles.line} />

          <MenuItem icon="help-circle-outline" label="Yordam" />
          <View style={styles.line} />

          <MenuItem icon="document-text-outline" label="Ommaviy oferta" />
          <View style={styles.line} />

          <MenuItem
            icon="shield-checkmark-outline"
            label="Maxfiylik siyosati"
          />

          <TouchableOpacity style={styles.onlineChatBtn}>
            <View style={styles.chatLeft}>
              <View style={styles.chatIconWhite}>
                <Ionicons
                  name="chatbubble-ellipses"
                  size={20}
                  color="#16212e"
                />
              </View>
              <Text style={styles.chatLabel}>Online chat</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <Text style={styles.version}>Talqin: 2.0.24</Text>
        <TouchableOpacity style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={22} color="#fff" />
          <Text style={styles.logoutText}>Chiqish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const MenuItem = ({ icon, label }: { icon: any; label: string }) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuItemLeft}>
      <Ionicons name={icon} size={22} color="#fff" />
      <Text style={styles.menuItemText}>{label}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#16212e",
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: "#2c3e50",
  },
  profileArea: {
    alignItems: "center",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "#fff",
    marginBottom: 15,
  },
  userName: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 20,
  },
  userPhone: {
    color: "#fff",
    fontSize: 14,
    marginTop: 5,
  },
  userId: {
    color: "#95a5a6",
    fontSize: 13,
    marginTop: 5,
  },
  menuContainer: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  menuItemText: {
    color: "#fff",
    fontSize: 15,
  },
  line: {
    height: 0.5,
    backgroundColor: "#2c3e50",
    marginLeft: 37,
  },
  onlineChatBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#1f2d3d",
    padding: 12,
    borderRadius: 30,
    marginTop: 30,
  },
  chatLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  chatIconWhite: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  chatLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  footer: {
    padding: 20,
    alignItems: "center",
  },
  version: {
    color: "#7f8c8d",
    fontSize: 14,
    marginBottom: 15,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#1f2d3d",
    width: "100%",
    paddingVertical: 12,
    borderRadius: 12,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default CustomDrawer;
