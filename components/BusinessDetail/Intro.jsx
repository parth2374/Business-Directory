import { View, Text, Image, TouchableOpacity, Alert, ToastAndroid } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import Entypo from '@expo/vector-icons/Entypo';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../configs/FirebaseConfig'
import { useUser } from '@clerk/clerk-expo';

export default function Intro({ business }) {

    const { user } = useUser();

    const onDelete = () => {
        Alert.alert('Do you want to delete?', 'This action will permanently delete this data from our servers', [
            {
                text: 'Cancel',
                style: 'cancel'
            },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => deleteBusiness()
            }
        ])
    }

    const deleteBusiness = async () => {
        await deleteDoc(doc(db, 'BusinessList', business?.id))
        router.back();
        ToastAndroid.show('Business Deleted Successfully!', ToastAndroid.LONG)
    }

    const router = useRouter();

    return (
        <View>
            <View
                style={{
                    position: 'absolute',
                    zIndex: 10,
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: 20,
                    marginTop: 20
                }}
            >
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back-circle" size={40} color="white" /></TouchableOpacity>
                <Ionicons name="heart-outline" size={40} color="#fff" />
            </View>
            <Image
                source={{ uri: business?.imageUrl }}
                style={{
                    width: '100%',
                    height: 340
                }}
            />

            <View
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    paddingTop: 20,
                    paddingRight: 20,
                    marginTop: -20,
                    backgroundColor: '#fff',
                    borderTopLeftRadius: 25,
                    borderTopRightRadius: 25
                }}
            >
                <View
                    style={{
                        padding: 20,
                        marginTop: -20,
                        backgroundColor: '#fff',
                        borderTopLeftRadius: 25,
                        borderTopRightRadius: 25
                    }}
                >
                    <Text
                        style={{
                            fontSize: 26,
                            fontFamily: 'bold'
                        }}
                    >
                        {business?.name}
                    </Text>
                    <Text
                        style={{
                            fontSize: 18,
                            fontFamily: 'regular'
                        }}
                    >
                        {business?.address}
                    </Text>
                </View>
                
                { user?.primaryEmailAddress?.emailAddress == business?.userEmail && <TouchableOpacity onPress={() => onDelete()}>
                    <Entypo name="trash" size={24} color="red" />
                </TouchableOpacity> }
            </View>
        </View>
    )
}