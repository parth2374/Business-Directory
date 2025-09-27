import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'

export default function PopularBusinessCard({ business }) {

    const router = useRouter();

    return (
        <TouchableOpacity
            onPress={() => router.push('/businessdetail/' + business?.id)}
        >
            <LinearGradient
                colors={['#FFFFFF', '#E6E6FA', '#6A1B9A']}
                style={{
                    marginLeft: 20,
                    padding: 15,
                    borderRadius: 15,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'linear-gradient(to right, #D3B0E0, #FFB6C1)'
                }}
            >
                <Image
                    source={{uri: business?.imageUrl}}
                    style={{
                        width: 200,
                        height: 130,
                        borderRadius: 15
                    }}
                />
                <View
                    style={{
                        marginTop: 7,
                        gap: 5
                    }}
                >
                    <Text
                        numberOfLines={1}
                        style={{
                            fontFamily: 'bold',
                            fontSize: 17,
                            color: '#fff',
                            width: 200
                        }}
                    >
                        {business?.name}
                    </Text>
                    <Text
                        numberOfLines={1}
                        style={{
                            fontFamily: 'regular',
                            fontSize: 13,
                            color: Colors.light,
                            width: 200
                        }}
                    >
                        {business?.address}
                    </Text>

                    <View style={{ paddingTop: 5, display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                        <View style={{ display: 'flex', flexDirection: 'row', gap: 5 }}>
                            <Image
                                source={require('./../../assets/images/star.png')}
                                style={{
                                    height: 15,
                                    width: 15
                                }}
                            />
                            <Text style={{ fontFamily: 'medium', color: '#fff' }}>Premier</Text>
                        </View>
                        <Text
                            style={{
                                fontFamily: 'medium',
                                backgroundColor: Colors.PRIMARY,
                                color: '#fff',
                                padding: 3,
                                fontSize: 10,
                                borderRadius: 5
                            }}
                        >
                            { business.category }
                        </Text>
                    </View>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    )
}