import { ActivityIndicator, Text, View } from "react-native";
import useFetch from "../hooks/useFetch";
import Nearbycard from "./NearbyCard";
import { useRouter } from "expo-router";

const NearbyJobs = () => {
  const { data, error, isLoading } = useFetch({
    endpoint: "search",
    query: {
      query: "React developer",
      num_pages: 2,
    },
  });

  const router = useRouter();

  return (
    <View style={{ marginBottom: 20}}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <Text style={{ fontSize: 17, fontWeight: "500" }}>
          Nearby Jobs
        </Text>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color='gray' style={{ margin: 40}} />
      ) : error ? (
        <Text>Something went wrong</Text>
      ) : data.length === 0 ? (
        <Text>No jobs found</Text>
      ) : (
        data.map((job) => (
          <Nearbycard
            key={job.job_id}
            item={job}
            handleNavigate={() =>
              router.push(`/job-details/${job.job_id}`)
            }
          />
        ))
      )}
    </View>
  );
};

export default NearbyJobs;
