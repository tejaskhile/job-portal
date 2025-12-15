import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";

const PopularJobCard = ({item, handleNavigate}) => {
  return (
    <TouchableOpacity
      onPress={handleNavigate}
      style={{
        width: 230,
        minHeight: 170,
        padding: 10,
        borderWidth: 1,
        borderColor: "#ccc",
        marginBottom: 10,
        borderRadius: 5,
        marginRight: 10,
      }}
    >
      <View >
        <View resizeMode="contain" style={{ borderColor: "#c9c9c9ff", borderRadius: 3, borderWidth: 1, padding: 7, width: 60, height: 60, justifyContent: "center", alignItems: "center", marginBottom: 10 }}>
            <Image source={{uri: item?.employer_logo ? item?.employer_logo : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6DMswunk7F25_BeXSf2w8JVHG65s4lc7v5wfG&s=0"}} style={{ width: 50, height: 50 }} resizeMode="contain"/>
        </View>
        <Text numberOfLines={2} style={{ color: "black", fontSize: 15, fontWeight: 500 }}>{item.job_title}</Text>
      </View>
        <Text style={{ color: "#474747ff", fontSize: 13 }}>{item.employer_name}</Text>
        <Text style={{ marginTop: 10, color: "#757575ff", fontSize: 12 }}>{item.job_location}</Text>
    </TouchableOpacity>
  );
};

export default PopularJobCard;
