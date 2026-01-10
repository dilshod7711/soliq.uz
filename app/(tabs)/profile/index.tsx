import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfileScreen = () => {
  const InfoRow = ({ label, value }: any) => (
    <View style={styles.infoRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.valueText}>{value}</Text>
    </View>
  );
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.buttonStyle}>
            <Entypo name="menu" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.refreshStyle}>
            <Feather name="refresh-cw" size={20} color="#fff" />
            <Text style={styles.refreshText}>Yangilash</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.CardName}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <FontAwesome5 name="user-alt" size={36} color="white" />
            </View>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>UMBAROV DILSHODJON</Text>
            <Text style={styles.userNameSecond}>FAXRIDDDIN O'G'LI</Text>
            <View style={styles.pinflRow}>
              <Text style={styles.pinflText}>JShShR: 200719072007</Text>
              <TouchableOpacity>
                <MaterialIcons name="content-copy" size={20} color="#0cc3b7" />
              </TouchableOpacity>
            </View>
            <Text style={styles.locationText}>
              Samarqand viloyati, Nurobod tumani
            </Text>
          </View>
        </View>
        <View style={styles.actionGrid}>
          <TouchableOpacity
            style={[styles.actionCard, styles.activeActionCard]}
          >
            <FontAwesome6 name="user-large" size={24} color="#fff" />
            <Text style={styles.actionTitle}>Profilim</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <FontAwesome6 name="briefcase" size={24} color="#fff" />
            <Text style={styles.actionTitle}>Ish joyi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <FontAwesome6 name="share-nodes" size={24} color="#fff" />
            <Text style={styles.actionTitle}>Aktivlar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <FontAwesome6 name="shield-halved" size={24} color="#fff" />
            <Text style={styles.actionTitle}>Soliqlarim</Text>
          </TouchableOpacity>
        </View>
        <View>
          <Text
            style={{
              color: "#fff",
              fontSize: 17,
              paddingLeft: 5,
              fontWeight: "bold",
            }}
          >
            Profilim
          </Text>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 10,
              marginTop: 14,
            }}
          >
            <View style={styles.profilsChek}>
              <MaterialCommunityIcons
                name="card-account-details-outline"
                size={18}
                color="#0cc3b7"
              />
              <Text style={{ color: "#FFF" }}>Hujjatlar</Text>
            </View>
            <View style={styles.profilsChek}>
              <Ionicons name="person-outline" size={18} color="#fff" />
              <Text style={{ color: "#FFF" }}>Malumoti</Text>
            </View>
            <View style={styles.profilsChek}>
              <MaterialCommunityIcons
                name="file-document-edit-outline"
                size={18}
                color="#fff"
              />
              <Text style={{ color: "#FFF" }}>Arizalarim</Text>
            </View>
          </View>
        </View>
        <View>
          <Text
            style={{
              color: "#fff",
              fontSize: 20,
              paddingLeft: 5,
              fontWeight: "bold",
              marginTop: 30,
            }}
          >
            ID karta
          </Text>
        </View>
        <View style={styles.passportCard}>
          <View style={styles.passportHeader}>
            <View style={styles.gerbIcon}>
              <Entypo name="shield" size={28} color="#0cc3b7" />
            </View>
            <View>
              <Text style={styles.countryName}>O'ZBEKISTON RESPUBLIKASI</Text>
              <Text style={styles.countryNameEng}>REPUBLIC OF UZBEKISTAN</Text>
              <Text style={styles.docType}>IDENTITY CARD</Text>
            </View>
          </View>

          <View style={styles.passportBody}>
            <View style={styles.photoSection}>
              <Image style={styles.passportPhoto} resizeMode="cover" />
              <View style={styles.signatureBox}>
                <Text style={styles.signatureText}>Imzo / Signature</Text>
              </View>
            </View>

            <View style={styles.dataSection}>
              <View style={styles.dataField}>
                <Text style={styles.fieldLabel}>Familiyasi / Surname</Text>
                <Text style={styles.fieldValue}>UMBAROV</Text>
              </View>

              <View style={styles.dataField}>
                <Text style={styles.fieldLabel}>Ismi / Given name(s)</Text>
                <Text style={styles.fieldValue}>DILSHODJON</Text>
              </View>

              <View style={styles.dataField}>
                <Text style={styles.fieldLabel}>
                  Otasining ismi / Patronymic
                </Text>
                <Text style={styles.fieldValue}>FAXRIDDIN O'G'LI</Text>
              </View>

              <View style={styles.twoColumns}>
                <View style={styles.leftColumn}>
                  <View style={styles.smallField}>
                    <Text style={styles.smallLabel}>Tug'ilgan sana</Text>
                    <Text style={styles.smallLabel}>Date of birth</Text>
                    <Text style={styles.smallValue}>01.06.2007</Text>
                  </View>

                  <View style={styles.smallField}>
                    <Text style={styles.smallLabel}>Jinsi / Sex</Text>
                    <Text style={styles.smallValue}>ERKAK / M</Text>
                  </View>

                  <View style={styles.smallField}>
                    <Text style={styles.smallLabel}>Berilgan sana</Text>
                    <Text style={styles.smallLabel}>Date of issue</Text>
                    <Text style={styles.smallValue}>01.11.2024</Text>
                  </View>
                </View>

                <View style={styles.rightColumn}>
                  <View style={styles.smallField}>
                    <Text style={styles.smallLabel}>Fuqaroligi</Text>
                    <Text style={styles.smallLabel}>Nationality</Text>
                    <Text style={styles.smallValue}>UZB</Text>
                  </View>

                  <View style={styles.smallField}>
                    <Text style={styles.smallLabel}>Hujjat raqami</Text>
                    <Text style={styles.smallLabel}>Document No.</Text>
                    <Text style={styles.smallValue}>AD2007197</Text>
                  </View>

                  <View style={styles.smallField}>
                    <Text style={styles.smallLabel}>Muddati</Text>
                    <Text style={styles.smallLabel}>Date of expiry</Text>
                    <Text style={styles.smallValue}>30.10.2034</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View>
          <Text
            style={{
              color: "#fff",
              fontSize: 20,
              paddingLeft: 5,
              fontWeight: "bold",
              marginTop: 30,
              marginBottom: 10,
            }}
          >
            Haydovchilik guvohnomasi
          </Text>
        </View>
        <View style={styles.driverLicense}>
          <View style={styles.licenseHeader}>
            <View style={styles.flagContainer}>
              <View
                style={[styles.flagStripe, { backgroundColor: "#0099ff" }]}
              />
              <View
                style={[styles.flagStripe, { backgroundColor: "#ffffff" }]}
              />
              <View
                style={[styles.flagStripe, { backgroundColor: "#1eb53a" }]}
              />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.licenseCountry}>
                O'ZBEKISTON RESPUBLIKASI
              </Text>
              <Text style={styles.licenseType}>HAYDOVCHILIK GUVOHNOMASI</Text>
              <Text style={styles.licenseTypeEng}>DRIVING LICENSE</Text>
            </View>
            <Entypo
              name="shield"
              size={24}
              color="#fff"
              style={{ opacity: 0.8 }}
            />
          </View>

          <View style={styles.licenseBody}>
            <View style={styles.licensePhotoSection}>
              <Image
                source={require("../../../assets/images/me.jpeg")}
                style={styles.licensePhoto}
                resizeMode="cover"
                blurRadius={5}
              />
              <View style={styles.licenseSignature}>
                <Text style={styles.signatureLabel}>Imzo / Signature</Text>
              </View>
            </View>

            <View style={styles.licenseInfo}>
              <View style={styles.licenseField}>
                <Text style={styles.licenseLabel}>1. Familiya / Surname</Text>
                <Text style={styles.licenseValue}>UMBAROV</Text>
              </View>

              <View style={styles.licenseField}>
                <Text style={styles.licenseLabel}>2. Ism / Given name(s)</Text>
                <Text style={styles.licenseValue}>DILSHODJON</Text>
              </View>

              <View style={styles.licenseFieldRow}>
                <View style={styles.licenseFieldSmall}>
                  <Text style={styles.licenseLabel}>3. Tug'ilgan sana</Text>
                  <Text style={styles.licenseValue}>01.06.2007</Text>
                </View>
                <View style={styles.licenseFieldSmall}>
                  <Text style={styles.licenseLabel}>4a. Berilgan</Text>
                  <Text style={styles.licenseValue}>01.11.2024</Text>
                </View>
              </View>

              <View style={styles.licenseFieldRow}>
                <View style={styles.licenseFieldSmall}>
                  <Text style={styles.licenseLabel}>4b. Muddati</Text>
                  <Text style={styles.licenseValue}>01.11.2034</Text>
                </View>
                <View style={styles.licenseFieldSmall}>
                  <Text style={styles.licenseLabel}>5. Raqami</Text>
                  <Text style={styles.licenseValue}>AA1234567</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.watermark}>
            <Entypo name="shield" size={100} color="#0cc3b710" />
          </View>

          <View style={styles.licenseOverlay}>
            <View style={styles.blurCircle} />
            <MaterialIcons name="info-outline" size={40} color="#0cc3b7" />
            <Text style={styles.noDataText}>Ma'lumot topilmadi</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a111a",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 20,
  },
  driverLicense: {
    backgroundColor: "#1e293bfb",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 80,
    position: "relative",
    borderWidth: 1,
    borderColor: "#0cc3b733",
  },
  licenseHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 12,
    backgroundColor: "#0cc3b7",
  },
  flagContainer: {
    width: 45,
    height: 28,
    borderRadius: 3,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#ffffff55",
  },
  actionGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 2,
    marginBottom: 25,
  },
  actionCard: {
    width: "23%",
    aspectRatio: 1,
    backgroundColor: "#1e293bfb",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  activeActionCard: {
    backgroundColor: "#06636b",
  },
  actionTitle: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
  },
  flagStripe: {
    flex: 1,
  },
  headerTextContainer: {
    flex: 1,
  },
  licenseCountry: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
  licenseType: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#fff",
  },
  licenseTypeEng: {
    fontSize: 9,
    color: "#fff",
    opacity: 0.8,
  },
  licenseBody: {
    flexDirection: "row",
    padding: 16,
    gap: 15,
  },
  licensePhotoSection: {
    alignItems: "center",
  },
  licensePhoto: {
    width: 95,
    height: 120,
    borderRadius: 10,
    backgroundColor: "#334155",
  },
  licenseSignature: {
    marginTop: 8,
    width: 95,
    paddingVertical: 4,
    borderTopWidth: 1,
    borderTopColor: "#0cc3b755",
  },
  signatureLabel: {
    fontSize: 8,
    color: "#9CA3AF",
    textAlign: "center",
  },
  licenseInfo: {
    flex: 1,
  },
  licenseField: {
    marginBottom: 10,
  },
  licenseFieldRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  licenseFieldSmall: {
    flex: 1,
  },
  licenseLabel: {
    fontSize: 8,
    color: "#9CA3AF",
    marginBottom: 2,
  },
  licenseValue: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#fff",
  },
  watermark: {
    position: "absolute",
    bottom: -20,
    right: -20,
    zIndex: -1,
  },
  licenseOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.88)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
    backdropFilter: "blur(20px)",
  },
  noDataText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1e293b",
    marginTop: 8,
    letterSpacing: 0.5,
  },
  blurCircle: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#0cc3b722",
    zIndex: -1,
  },
  headerIcons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  buttonStyle: {
    backgroundColor: "#0cc3b70f",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#0cc3b75c",
    width: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  refreshStyle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#0cc3b712",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#0cc3b75c",
  },
  refreshText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "500",
  },
  CardName: {
    marginBottom: 24,
    borderRadius: 20,
    backgroundColor: "#06636b",
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  avatarContainer: {
    alignItems: "center",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#0cc3b75c",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#0cc3b75c",
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 2,
  },
  userNameSecond: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 8,
  },
  pinflRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  pinflText: {
    fontSize: 13,
    color: "#0cc3b7",
    fontWeight: "500",
  },
  locationText: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  cardsGrid: {
    marginBottom: 20,
  },
  cardsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  profileCard: {
    flex: 1,
    backgroundColor: "#1e293bfb",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 110,
  },
  profilsChek: {
      padding: 3,
      
    borderRadius: 20,
    backgroundColor: "#1e293bfb",
    width: 120,
    height: 40,
    gap: 4,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  cardIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  cardTitle: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
    textAlign: "center",
  },
  passportCard: {
    backgroundColor: "#1e293bfb",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 20,
    marginTop: 10,
  },
  passportHeader: {
    backgroundColor: "#06636b",
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 12,
  },
  gerbIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  countryName: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
  countryNameEng: {
    fontSize: 9,
    color: "#fff",
    opacity: 0.9,
  },
  docType: {
    fontSize: 10,
    fontWeight: "600",
    color: "#fff",
    marginTop: 2,
  },
  passportBody: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
  },
  photoSection: {
    alignItems: "center",
  },
  passportPhoto: {
    width: 100,
    height: 130,
    borderRadius: 8,
    backgroundColor: "#334155",
  },
  signatureBox: {
    marginTop: 8,
    width: 100,
    paddingVertical: 4,
    borderTopWidth: 1,
    borderTopColor: "#0cc3b7",
  },
  signatureText: {
    fontSize: 8,
    color: "#9CA3AF",
    textAlign: "center",
  },
  dataSection: {
    flex: 1,
  },
  dataField: {
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: 8,
    color: "#9CA3AF",
    marginBottom: 2,
  },
  fieldValue: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#fff",
  },
  twoColumns: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  leftColumn: {
    flex: 1,
  },
  rightColumn: {
    flex: 1,
  },
  smallField: {
    marginBottom: 8,
  },
  smallLabel: {
    fontSize: 7,
    color: "#9CA3AF",
    lineHeight: 9,
  },
  smallValue: {
    fontSize: 11,
    fontWeight: "600",
    color: "#fff",
    marginTop: 2,
  },
  mrzZone: {
    backgroundColor: "#0F1B2B",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  mrzLine: {
    fontSize: 10,
    fontFamily: "monospace",
    color: "#0cc3b7",
    letterSpacing: 1,
  },

  // Eski styles
  cardContainer: {
    backgroundColor: "#1a2430",
    borderRadius: 12,
    padding: 10,
    width: "100%",
    aspectRatio: 1.58,
    overflow: "hidden",
    marginTop: 20,
  },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#444",
    paddingBottom: 5,
  },
  greenPatch: {
    width: 40,
    height: 15,
    backgroundColor: "#00a651",
    marginRight: 10,
  },
  headerText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  mainContent: {
    flexDirection: "row",
    marginTop: 15,
  },
  photoContainer: {
    alignItems: "center",
  },
  profilePhoto: {
    width: 100,
    height: 130,
    borderRadius: 15,
    backgroundColor: "#fff",
  },
  infoContainer: {
    flex: 1,
    paddingLeft: 15,
  },
  infoRow: {
    marginBottom: 6,
  },
  label: {
    color: "#a0a0a0",
    fontSize: 8,
  },
  valueText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
  },
});

export default ProfileScreen;
