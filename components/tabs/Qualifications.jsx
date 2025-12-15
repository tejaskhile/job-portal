import { View, Text } from 'react-native'
import React from 'react'

const Qualifications = ({qualifications}) => {
  return (
    <View style={{marginTop: 10}}>
      <Text>{qualifications}</Text>
    </View>
  )
}

export default Qualifications