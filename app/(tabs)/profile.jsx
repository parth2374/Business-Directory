import { View, Text } from 'react-native'
import React from 'react'
import UserIntro from '../../components/Profile/UserIntro'
import MenuList from '../../components/Profile/MenuList'

export default function profile() {
    return (
        <View
            style={{
                padding: 20,
                backgroundColor: '#fff',
                height: '100%'
            }}
        >
            <Text
                style={{
                    fontFamily: 'bold',
                    fontSize: 35,
                    marginTop: 20
                }}
            >
                Profile
            </Text>

            {/* User Info */}
            <UserIntro />

            {/* Menu List */}
            <MenuList />

        </View>
    )
}