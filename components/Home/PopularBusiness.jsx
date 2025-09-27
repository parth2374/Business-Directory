import { View, Text, FlatList, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors } from '@/constants/Colors'
import { collection, getDocs, limit, query } from 'firebase/firestore'
import { db } from '@/configs/FirebaseConfig'
import PopularBusinessCard from './PopularBusinessCard'

export default function PopularBusiness() {

    const [businessList, setBusinessList] = useState([]);
    useEffect(() => {
        GetBusinessList();
    }, [])

    const GetBusinessList = async () => {
        setBusinessList([]);
        const q = query(collection(db, 'BusinessList'), limit(10));
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
            setBusinessList(prev=>[...prev, {id: doc?.id, ...doc.data()}])
        })
    }

    return (
        <View>
            <View
                style={{
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 10
                }}
            >
                <Text
                    style={{
                        fontSize: 20,
                        fontFamily: 'bold'
                    }}
                >
                    Popular Business
                </Text>

                <View
                    style={{
                        color: Colors.PRIMARY,
                        fontFamily: 'medium',
                        marginTop: 5
                    }}
                >
                    <Text
                        style={{
                            color: Colors.PRIMARY,
                            fontFamily: 'medium'
                        }}
                    >
                        Top in List
                    </Text>
                </View>
            </View>

            <FlatList
                data={businessList}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    <PopularBusinessCard business={item} key={index} />
                )}
            />
        </View>
    )
}

/**

const [businessList, setBusinessList] = useState([]);

useEffect(() => {
    getBusinessList();    
}, [])

const getBusinessList = async () => {
    setBusinessList([]);
    const q = query(collection(db, 'BusinessList'), limit(10));
    const querySnapshot = await getDocs(q);
    
    querySnapshot.forEach((doc) => {
        console.log(doc.data()); 
        setBusinessList((prev) => [...prev, doc.data()]);
    })
}

**/