import { View, Text } from 'react-native'
import React from 'react'

export default function About({ business }) {
    return (
        <View
            style={{
                padding: 20
            }}
        >
            <Text
                style={{
                    fontFamily: 'bold',
                    fontSize: 20,
                    marginBottom: 10
                }}
            >
                About
            </Text>
            <Text
                style={{
                    fontFamily: 'regular',
                    lineHeight: 25
                }}
            >
                {business?.about}
            </Text>
        </View>
    )
}