import { useRouter } from "expo-router";
import { StyleSheet, Text, ScrollView, View } from "react-native";
import Welcome from "../components/Welcome";
import PopularJobs from "../components/PopularJobs";
import NearbyJobs from "../components/NearbyJobs";
import React from "react";

export default function Home() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = React.useState("")
  return (
    <>
      <View style={styles.container}>
        {/* <View >
          <Text styles={{ marginTop: 20, fontSize: 18, fontWeight: "bold" }}>JobHunt</Text>
        </View> */}
        <ScrollView style={{paddingTop: 20}} showsVerticalScrollIndicator={false}>
          <Welcome 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          handleClick={()=>{
            if(searchTerm){
              router.push(`/search/${searchTerm}`)
            }
          }}
          />
          <PopularJobs />
          <NearbyJobs />
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  btn:{
    width: 26,
    height: 26,
    resizeMode: "contain",
  }
});
