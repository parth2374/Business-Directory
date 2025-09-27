import { View, Text, FlatList, ScrollView, Image, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/clerk-expo'
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../configs/FirebaseConfig';
import BusinessListCard from '../../components/Explore/BusinessListCard'
import { useNavigation } from 'expo-router';
import { Colors } from '../../constants/Colors';

export default function MyBusiness() {

    const { user } = useUser();
    const navigation = useNavigation();
    const [businessList, setBusinessList] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        navigation.setOptions({
            headerShown: true,
            headerTitle: 'My Business',
            // headerTintColor: '#fff',
            // headerStyle: {
            //     backgroundColor: Colors.PRIMARY,
            // }
        })
        user && GetUserBusiness()
    }, [user])

    const GetUserBusiness = async () => {
        setLoading(true);
        setBusinessList([]);
        const q = query(collection(db, 'BusinessList'), where('userEmail', '==', user?.primaryEmailAddress?.emailAddress));

        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
            console.log(doc.data());
            setBusinessList(prev => [...prev, { id: doc.id, ...doc.data() }])
        })
        setLoading(false);
    }

    return (
        <ScrollView style={{ padding: 20, backgroundColor: '#fff', height: '100%' }}>
            <Text
                style={{
                    fontFamily: 'bold',
                    fontSize: 30,
                    marginTop: 20
                }}
            >
                My Business
            </Text>

            { businessList.length > 0 && loading == false ?
                <FlatList
                    showsVerticalScrollIndicator={false}
                    data={businessList}
                    onRefresh={GetUserBusiness}
                    refreshing={loading}
                    renderItem={({ item, index }) => (
                        <BusinessListCard business={item} key={index} />
                    )}
                />
                :
                loading ?
                    <ActivityIndicator size="large" color={Colors.PRIMARY} style={{ marginTop: '90%' }} />
                    :
                    <View style={{ alignItems: 'center' }}>
                        <Image
                            source={require('../../assets/images/GroovyDoodle.png')}
                            style={{
                                height: 270,
                                width: 350,
                                marginTop: 100
                            }}
                        />
                        <Text style={{ fontFamily: 'bold', fontSize: 30, marginTop: 20 }}>Uh-oh!</Text>
                        <Text style={{ fontFamily: 'regular', fontSize: 20, marginTop: 20, color: Colors.GRAY, textAlign: 'center' }}>You do not any business registered with our app!</Text>
                    </View>
            }

            <View style={{ height: 50 }}></View>
        </ScrollView>
    )
}