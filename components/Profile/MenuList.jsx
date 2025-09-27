import { View, Text, FlatList, Image, Share } from 'react-native'
import React from 'react'
import { Colors } from '../../constants/Colors'
import { TouchableOpacity } from 'react-native'
import { useRouter } from 'expo-router'
import { useAuth } from '@clerk/clerk-expo'

export default function MenuList() {

    const router = useRouter();
    const { signOut } = useAuth();

    const menuList = [
        {
            id: 1,
            name: 'Add Business',
            icon: require('../../assets/images/add.png'),
            path: '/business/add-business'
        },
        {
            id: 2,
            name: 'My Business',
            icon: require('../../assets/images/business-and-trade.png'),
            path: '/business/my-business'
        },
        {
            id: 3,
            name: 'Share App',
            icon: require('../../assets/images/share_1.png'),
            path: 'share'
        },
        {
            id: 4,
            name: 'Logout',
            icon: require('../../assets/images/logout.png'),
            path: 'logout'
        }
    ]

    const onMenuClick = (item) => {
        if (item.path === 'logout') {
            signOut();
            return ;
        }
        if (item.path === 'share') {
            Share.share({ message: 'Download the Business Blend App from Parth Bansal. Download URL: ' })
            return ;
        }
        router.push(item?.path)
    }

    return (
        <View style={{ marginTop: 15 }}>
            <FlatList
                data={menuList}
                renderItem={({ item, index }) => (
                    <TouchableOpacity
                        onPress={() => onMenuClick(item)}
                        style={{
                            padding: 10,
                            margin: 10,
                            borderRadius: 15,
                            backgroundColor: 'white',
                            shadowColor: '#000', // Shadow color
                            shadowOffset: { width: 0, height: 4 }, // Shadow offset
                            shadowOpacity: 0.1, // Shadow opacity
                            shadowRadius: 6, // Shadow radius
                            // Alternative shadow for additional effect
                            elevation: 6, // Android shadow equivalent
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 20,
                            alignItems: 'center',
                            paddingLeft: 60
                        }}
                    >
                        <Image
                            source={item?.icon}
                            style={{
                                width: 50,
                                height: 50
                            }}
                        />
                        <Text
                            style={{
                                fontFamily: 'medium',
                                fontSize: 20
                            }}
                        >
                            {item?.name}
                        </Text>
                    </TouchableOpacity>
                )}
            />

            <Text
                style={{
                    fontFamily: 'regular',
                    textAlign: 'center',
                    marginTop: 30
                }}
            >
                Developed By Parth Bansal @ 2024
            </Text>
        </View>
    )
}