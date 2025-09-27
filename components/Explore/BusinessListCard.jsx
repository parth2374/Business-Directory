import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import { Colors } from '../../constants/Colors'
import { useRouter } from 'expo-router'
import { LinearGradient } from 'expo-linear-gradient'

export default function BusinessListCard({ business }) {

    const router = useRouter();

    return (
        <TouchableOpacity
            onPress={() => router.push('/businessdetail/' + business?.id)}
            style={{
                borderRadius: 15,
                marginTop: 15,
                backgroundColor: '#000'
            }}
        >
            <Image
                source={{ uri: business?.imageUrl }}
                style={{
                    width: '100%',
                    height: 170,
                    borderTopLeftRadius: 15,
                    borderTopRightRadius: 15
                }}
            />
            <LinearGradient
                colors={['#6A1B9A','#E6E6FA']} style={{ paddingLeft: 20, paddingTop: 10, paddingBottom: 10, paddingRight: 20, backgroundColor: '#6A1B9A', borderRadius: 15, marginTop: -20 }}>
                <Text numberOfLines={2} style={{ fontFamily: 'bold', fontSize: 20, color: '#fff' }}>{business?.name}</Text>
                <Text numberOfLines={2} style={{ fontFamily: 'medium', color: '#000' }}>{business?.address}</Text>
            </LinearGradient>
        </TouchableOpacity>
    )
}