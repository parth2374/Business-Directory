import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import { Colors } from '@/constants/Colors'

export default function CategoryItem({ category, onCategoryPress }) {
    return (
        <TouchableOpacity onPress={() => onCategoryPress(category)}>
            <View
                style={{
                    padding: 15,
                    backgroundColor: Colors.BACK_BG,
                    borderRadius: 99,
                    marginRight: 15,
                    alignItems: 'center'
                }}
            >
                <Image
                    source={{uri: category?.icon}}
                    style={{
                        width: 40,
                        height: 40,
                        alignSelf: 'center'
                    }}
                />
            </View>

            <Text
                style={{
                    fontSize: 12,
                    fontFamily: 'medium',
                    textAlign: 'center',
                    width: 80,
                    marginTop: 5
                }}
            >
                {category?.name}
            </Text>
        </TouchableOpacity>
    )
}