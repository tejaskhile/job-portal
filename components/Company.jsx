import { View, Text, Image} from 'react-native'
import React from 'react'

const Company = ({companyName, companyTitle, companyLogo}) => {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', height: 180}}>
      <Image resizeMode='contain' source={{ uri: companyLogo ? companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6DMswunk7F25_BeXSf2w8JVHG65s4lc7v5wfG&s=0" }} style={{ width: 100, height: 100, marginTop: -20 }} />
      <Text numberOfLines={1} style={{ fontSize: 22, fontWeight: 'bold', justifyContent: 'center', alignItems: 'center' }}>{companyTitle}</Text>
      <Text style={{ fontSize: 16, fontWeight: 'medium' }}>{companyName}</Text>
    </View>
  )
}

export default Company     