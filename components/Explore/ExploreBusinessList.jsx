import { View, Text, FlatList, ScrollView, Image } from 'react-native'
import React, { useEffect } from 'react'
import BusinessListCard from './BusinessListCard'
import { Colors } from '../../constants/Colors'

export default function ExploreBusinessList({ businessList }) {
    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <FlatList
                data={businessList}
                renderItem={({ item, index }) => (
                    <BusinessListCard business={item} key={index} />
                )}
                style={{ paddingRight: 20, paddingBottom: 20 }}
            />
            <View style={{ height: 270 }}></View>
        </ScrollView>
    )
}