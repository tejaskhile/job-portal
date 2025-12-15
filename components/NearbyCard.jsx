import { View, Text, Image, TouchableOpacity } from "react-native";

const Nearbycard = ({ item, handleNavigate }) => {
  return (
    <TouchableOpacity
      onPress={handleNavigate}
      style={{
        padding: 8,
        borderWidth: 1,
        borderColor: "#ccc",
        marginBottom: 10,
        borderRadius: 10,
        marginRight: 10
      }}
    >
      <View
        resizeMode="contain"
        style={{
          flex: 1,
          padding: 8,
          gap: 10,
          flexDirection: "row",
          borderColor: "#c9c9c9ff",
          padding: 7,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Image
          source={{
            uri: item?.employer_logo
              ? item?.employer_logo
              : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6DMswunk7F25_BeXSf2w8JVHG65s4lc7v5wfG&s=0",
          }}
          style={{
            padding: 7,
            width: 50,
            height: 50,
            justifyContent: "center",
            alignItems: "center",
          }}
          resizeMode="contain"
        />
        <View style={{ justifyContent: "center", alignItems: "flex-start" }}>
          <Text
            numberOfLines={2}
            style={{
              color: "black",
              fontSize: 16,
              fontWeight: 500,
              width: 200,
            }}
          >
            {item.job_title}
          </Text>
          <Text style={{ color: "#757575ff", fontSize: 13 }}>
            {item.job_employment_type}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default Nearbycard;
