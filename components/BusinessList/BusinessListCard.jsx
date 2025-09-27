// 2:11:48

import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import { useRouter } from 'expo-router'

export default function BusinessListCard({ business }) {

    const router = useRouter();

    return (
        <TouchableOpacity
            style={{
                padding: 10,
                margin: 10,
                borderRadius: 15,
                backgroundColor: 'white',
                shadowColor: Colors.PRIMARY, // Shadow color
                shadowOffset: { width: 0, height: 10 }, // Shadow offset
                shadowOpacity: 0.1, // Shadow opacity
                shadowRadius: 6, // Shadow radius
                // Alternative shadow for additional effect
                elevation: 6, // Android shadow equivalent
                display: 'flex',
                flexDirection: 'row',
                gap: 10,
                // alignItems: 'center'
            }}
            onPress={() =>router.push('/businessdetail/' + business?.id)}
        >
            <Image
                source={{ uri: business?.imageUrl }}
                style={{
                    width: 120,
                    height: 120,
                    borderRadius: 15
                }}
            />
            <View style={{ flex: 1, gap: 7 }}>
                <Text numberOfLines={2} style={{ fontFamily: 'bold', fontSize: 20 }}>{business?.name}</Text>
                <Text numberOfLines={4} style={{ fontFamily: 'regular', color: Colors.GRAY, fontSize: 15 }}>{business?.address}</Text>
                <View style={{ display: 'flex', flexDirection: 'row', gap: 5 }}>
                    <Image
                        source={require('./../../assets/images/star.png')}
                        style={{
                            height: 15,
                            width: 15
                        }}
                    />
                    <Text style={{ fontFamily: 'medium' }}>Ratings</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}