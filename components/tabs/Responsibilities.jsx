import { View, Text } from 'react-native'
import React from 'react'

const Responsibilities = ({responsibilities}) => {
  return (
    <View style={{marginTop: 10}}>
      <Text>{responsibilities}</Text>
    </View>
  )
}

export default Responsibilities