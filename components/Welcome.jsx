import React from 'react'
import { View, FlatList, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native'
import search from '../assets/icons/search.png'
import { useRouter } from 'expo-router'

const data = {
  jobTypes: ["Full-time", "Part-time", "Contractor"]
}

const Welcome = ({handleClick, searchTerm, setSearchTerm}) => {
  const [activeJob, setActiveJob] = React.useState(data.jobTypes[0])
  const router = useRouter();
  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: '400', marginBottom: 4 }}>Hello User!</Text>
      <Text style={{ fontSize: 24, fontWeight: '600', marginBottom: 10 }}>Find Your Perfect Job.</Text>

      <TouchableOpacity style={styles.searchContainer}>
        <TextInput
          style={{ fontSize: 16, color: '#6d6d6dff', flex: 1 }}
          placeholder="Search for jobs"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        <TouchableOpacity onPress={handleClick}>
          <Image style={styles.searchBtn} source={search}/>
        </TouchableOpacity>
      </TouchableOpacity>

      <View style={{ marginTop: 10 }}>
        <FlatList
          data={data.jobTypes}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {setActiveJob(item); 
                router.push(`/search/${item}`)}}
              style={[
                styles.jobButton,
                activeJob === item ? styles.jobButtonActive : styles.jobButtonInactive
              ]}
            >
              <Text style={[
                styles.jobText,
                activeJob === item ? styles.jobTextActive : styles.jobTextInactive
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: "#faf8f8ff",
    marginTop: 10,
    marginBottom: 10,
  },
  searchBtn :{
    width: 30,
    height: 30,
    resizeMode: "contain",
    tintColor: "#ff5050ff"
  },

  jobButton: {
    marginRight: 5,
    borderRadius: 50,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
  },
  jobButtonActive: {
    borderColor: '#222222ff',
    backgroundColor: 'transparent',
    opacity: 1,
  },
  jobButtonInactive: {
    borderColor: '#c4c4c4',
    backgroundColor: 'transparent',
    opacity: 0.6,
  },
  jobText: {
    fontSize: 14,
  },
  jobTextActive: {
    color: '#000000',
    fontWeight: '500',
  },
  jobTextInactive: {
    color: '#8a8a8a',
    fontWeight: '400',
  }
})
export default Welcome
