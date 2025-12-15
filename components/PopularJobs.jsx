import React, { useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import PopularJobCard from "./PopularJobCard";
import useFetch from "../hooks/useFetch";
import { useRouter } from "expo-router";

const PopularJobs = () => {
  const router = useRouter()
  const {data, error, isLoading} = useFetch({
    endpoint: "search",
    query: {
      query: "Software Developer",
      num_pages: 2
    },
  });

  return (
    <View style={{ marginTop: 15, marginBottom: 10, gap: 10 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 17, fontWeight: 500 }}>Popular Jobs</Text>
      </View>
      <View>
        {isLoading ? (
          <ActivityIndicator size="large" color="gray" margin='40'/>
        ) : error ? <Text>Something went wrong</Text> : (
          <View>
            <FlatList
            style={{ marginRight: 10 }}
            data={data}
            horizontal
            keyExtractor={item=>item?.job_id}
            renderItem={({item})=>(
              <PopularJobCard 
              item={item} 
              handleNavigate={()=>router.push(`/job-details/${item?.job_id}`)}/>
            )}
            setIsLoading={false}
            >
            </FlatList>
          </View>
        )
        }
      </View>
    </View>
  );
};

export default PopularJobs;
