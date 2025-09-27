import { View, Text, TextInput, Image } from 'react-native'
import React, { useState } from 'react'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../../constants/Colors'
import Category from '../../components/Home/Category'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../configs/FirebaseConfig'
import ExploreBusinessList from '../../components/Explore/ExploreBusinessList'

export default function history() {

    const [businessList, setBusinessList] = useState([]);

    const GetBusinessByCategory = async (category) => {
        setBusinessList([]);
        const q = query(collection(db, 'BusinessList'), where('category', '==', category))
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
            setBusinessList(prev => [...prev, { id: doc?.id, ...doc.data() }]);
        })
    }

    return (
        <View
            style={{
                paddingTop: 20,
                paddingLeft: 20,
                backgroundColor: '#fff',
                height: '100%'
            }}
        >
            <Text
                style={{
                    fontFamily: 'bold',
                    fontSize: 30,
                    marginTop: 20
                }}
            >
                Explore More
            </Text>

            {/* Search Bar */}
            <View
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 10,
                    alignItems: 'center',
                    backgroundColor: '#fff',
                    padding: 10,
                    marginVertical: 10,
                    marginTop: 15,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: Colors.PRIMARY,
                    paddingBottom: 20,
                    marginBottom: 25,
                    marginRight: 20
                }}
            >
                <Ionicons style={{ paddingTop: 10 }} name='search' size={24} color={Colors.PRIMARY} />
                <TextInput style={{ fontFamily: 'medium', fontSize: 16, width: 270, paddingTop: 10 }} placeholder='Search...' />
            </View>

            {/* Category */}
            <View style={{ marginLeft: -20 }}>
                <Category explore={true} onCategorySelect={(category) => GetBusinessByCategory(category)} />
            </View>

            {/* Business List */}
            <View style={{ marginTop: 10 }}>
                <ExploreBusinessList businessList={businessList} />
            </View>
        </View>
    )
}