import { View, Text, FlatList, ImageBackground, ActivityIndicator, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/configs/FirebaseConfig';
import BusinessListCard from '../../components/BusinessList/BusinessListCard';
import { Colors } from './../../constants/Colors';

export default function BusinessListByCategory() {

    const navigation = useNavigation();
    const { category } = useLocalSearchParams();
    const [businessList, setBusinessList] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        navigation.setOptions({
            headerShown: true,
            headerTitle: category
        });
        getBusinessList();
    }, []);

    // Used to get business list by category
    const getBusinessList = async () => {
        setLoading(true);
        setBusinessList([]);
        const q = query(collection(db, 'BusinessList'), where("category", '==', category));
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
            setBusinessList(prev => [...prev, { id: doc.id, ...doc.data() }])
        })
        setLoading(false);
    }

    return (
        <View style={{ backgroundColor: '#fff', height: '100%' }}>
            { businessList?.length > 0 && loading == false ? 
                <FlatList
                    data={businessList}
                    onRefresh={getBusinessList}
                    refreshing={loading}
                    renderItem={({ item, index }) => (
                        <BusinessListCard
                            business={item}
                            key={index}
                        />
                    )}
                />
                :
                loading ?
                    <ActivityIndicator
                        size="large"
                        color={Colors.PRIMARY}
                        style={{
                            marginTop: '70%'
                        }}
                    />
                    :
                    <View style={{ alignItems: 'center' }}>
                        <Image
                            source={{ uri: 'https://opendoodles.s3-us-west-1.amazonaws.com/clumsy.png' }}
                            style={{
                                height: 270,
                                width: 350,
                                marginTop: 100
                            }}
                        />
                        <Text style={{ fontFamily: 'bold', fontSize: 30, marginTop: 20 }}>Uh-oh!</Text>
                        <Text style={{ fontFamily: 'regular', fontSize: 20, marginTop: 20, color: Colors.GRAY }}>No Business Found!</Text>
                    </View>
            }
        </View>
    )
}

/**

const navigation = useNavigation();
const { category } = useLocalSearchParams();
const [businessList, setBusinessList] = useState([]);

useEffect(() => {
    navigation.setOptions={{
        headerShown: true,
        headerTitle: category
    }}

    getBusinessList();
}, [])

const getBusinessList = async () => {
    setBusinessList([]);
    const q = query(collection(db, 'BusinessList'), where('category', '==', category));
    const querySnapshot = await getDocs(q);
    
    querySnapshot.forEach((doc) => {
        console.log(doc.data());
        setBusinessList(prev => [...prev, doc.data()]) 
    })
}

**/