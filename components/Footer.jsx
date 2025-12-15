import { View, Text, Image, TouchableOpacity, Linking } from "react-native";
import heart from "../assets/icons/heart-ol.png";
import heartClose from "../assets/icons/heart.png";

const Footer = ({ link }) => {
  if (!link) return null;

  return (
    <View
      style={{
        position: "absolute", 
        bottom: 20,
        left: 0,
        right: 0,
        padding: 14,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        width: "100%",
        gap: 10
      }}
    >
      <TouchableOpacity style={{ padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#d3d3d3", marginLeft: 10 }}>
        <Image source={heart} style={{ width: 23, height: 23 }} />
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          backgroundColor: "#ff7272ff",
          borderRadius: 10,
          paddingVertical: 12,
          alignItems: "center",
          width: "80%",
        }}
        onPress={() => Linking.openURL(link)}
      >
        <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff" }}>
          Apply now
        </Text>
      </TouchableOpacity>
      
    </View>
  );
};

export default Footer;
