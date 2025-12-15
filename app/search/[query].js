import { View, Text, ActivityIndicator, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import useFetch from "../../hooks/useFetch";
import Nearbycard from "../../components/NearbyCard";

const SearchResults = () => {
  const { query } = useLocalSearchParams();
  const router = useRouter();

  const { data, isLoading, error } = useFetch({
    endpoint: "search",
    query: {
      query,
      num_pages: "3",
    },
  });

  console.log({ query });

  return (
    <View style={{ padding: 20, marginTop: 30 }}>
      <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 10 }}>
        Results for "{query}"
      </Text>

      {isLoading ? (
        <ActivityIndicator marginTop={30} size="large" color="gray" />
      ) : error ? (
        <Text>Something went wrong</Text>
      ) : data?.length === 0 ? (
        <Text>No jobs found</Text>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {data.map((job) => (
            <Nearbycard
              key={job.job_id}
              item={job}
              handleNavigate={() => router.push(`/job-details/${job.job_id}`)}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default SearchResults;
