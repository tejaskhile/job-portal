import { useRouter, useLocalSearchParams } from "expo-router";
import {
  View,
  ScrollView,
  Text,
  Image,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import left from "../../assets/icons/left.png";
import useFetch from "../../hooks/useFetch.js";
import Company from "../../components/Company.jsx";
import About from "../../components/tabs/About.jsx";
import React, { useState } from "react";
import Qualifications from "../../components/tabs/Qualifications.jsx";
import Responsibilities from "../../components/tabs/Responsibilities.jsx";
import Footer from "../../components/Footer.jsx";

export default function JobDetails() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const tabs = ["About", "Qualifications", "Responsibilities"];

  const [activeTab, setActiveTab] = useState(tabs[0]);

  const { data, error, isLoading } = useFetch({
    endpoint: "job-details",
    query: { job_id: params.id },
  });

  const displayTabsContent = () => {
    switch (activeTab) {
      case "About":
        return (
          <About
            description={data[0]?.job_description}
            date_posted={data[0]?.job_posted_at}
          />
        );
      case "Qualifications":
        return (
          <Qualifications
            qualifications={data[0]?.job_highlights?.Qualifications}
          />
        );
      case "Responsibilities":
        return (
          <Responsibilities
            responsibilities={data[0]?.job_highlights?.Responsibilities}
          />
        );
      default:
        return null;
    }
  };

  console.log(params.id);

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 10,
        paddingVertical: 30,
        paddingBottom: 90,
      }}
    >
      <TouchableOpacity onPress={() => router.back()}>
        <Image source={left} style={{ width: 30, height: 30 }} />
      </TouchableOpacity>
      {isLoading ? (
        <ActivityIndicator
          style={{ marginTop: 40 }}
          size="large"
          color="gray"
        />
      ) : error ? (
        <Text style={{ marginTop: 40, color: "red" }}>
          Something went wrong
        </Text>
      ) : (
        <ScrollView style={{ marginTop: 20 }}>
          <Company
            companyName={data[0]?.employer_name}
            companyLogo={data[0]?.employer_logo}
            companyTitle={data[0]?.job_title}
          />
          <View
            style={{
              justifyContent: "center",
              flexDirection: "row",
              gap: 30,
            }}
          >
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={{
                  paddingBottom: 6,
                  borderBottomWidth: activeTab === tab ? 2 : 0,
                }}
              >
                <Text
                  style={{
                    fontWeight: activeTab === tab ? "700" : "400",
                  }}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {displayTabsContent()}
        </ScrollView>
      )}
      <Footer link={data[0]?.job_google_link} />
    </View>
  );
}
