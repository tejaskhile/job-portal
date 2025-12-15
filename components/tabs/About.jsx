import { View, Text } from 'react-native'

export default function About({description, date_posted}) {
  return (
    <View style={{marginTop: 10}}>
        <Text style={{ color: "#757575ff", fontSize: 12 }}>{date_posted ? date_posted : ""}</Text>
        <Text>{description ? description : "No description available"}</Text>
    </View>
  )
}