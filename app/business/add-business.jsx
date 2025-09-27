import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, ToastAndroid, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useNavigation } from 'expo-router'
import { Colors } from '../../constants/Colors';
import * as ImagePicker from 'expo-image-picker';
import RNPickerSelect from 'react-native-picker-select';
import { query, collection, getDocs, setDoc, doc } from 'firebase/firestore';
import { db, storage } from '../../configs/FirebaseConfig'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { useUser } from '@clerk/clerk-expo';

export default function AddBusiness() {

    const navigation = useNavigation();
    const { user } = useUser();
    const [image, setImage] = useState(null);
    const [categoryList, setCategoryList] = useState([]);

    const [name, setName] = useState();
    const [address, setAddress] = useState();
    const [contact, setContact] = useState();
    const [website, setWebsite] = useState();
    const [about, setAbout] = useState();
    const [category, setCategory] = useState();
    const [loading, setLoading] = useState(false);
    
    useEffect(() => {
        navigation.setOptions({
            headerTitle: 'Add New Business',
            headerShown: true
        })

        GetCategoryList();
    }, [])

    const onImagePick = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 1,
        });

        setImage(result?.assets[0]?.uri)
    }

    const GetCategoryList = async () => {
        setCategoryList([]);
        const q = query(collection(db, 'Category'));
        const snapShot = await getDocs(q);

        snapShot.forEach((doc) => {
            setCategoryList(prev => [...prev, {
                label: (doc.data()).name,
                value: (doc.data()).name
            }])
        })
    }

    const onAddNewBusiness = async () => {
        setLoading(true);
        const fileName = Date.now().toString() + ".jpg";
        const resp = await fetch(image);
        const blob = await resp.blob();

        const imageRef = ref(storage, 'business-directory/' + fileName);

        uploadBytes(imageRef, blob).then((snapshot) => {
            console.log('File Uploaded...')
        }).then(resp => {
            getDownloadURL(imageRef).then(async(downloadUrl) => {
                saveBusinessDetail(downloadUrl);
            })
        })

        setLoading(false)
    }

    const saveBusinessDetail = async (imageUrl) => {
        await setDoc(doc(db, 'BusinessList', Date.now().toString()), {
            name: name,
            address: address,
            contact: contact,
            about: about,
            website: website,
            category: category,
            username: user?.fullName,
            userEmail: user?.primaryEmailAddress?.emailAddress,
            userImage: user?.imageUrl,
            imageUrl: imageUrl
        })

        setLoading(false);
        ToastAndroid.show('New Business Added...', ToastAndroid.LONG)
    }

    return (
        <ScrollView style={{ backgroundColor: '#fff', height: '100%', padding: 20 }}>
            <Text
                style={{
                    fontFamily: 'bold',
                    fontSize: 25
                }}
            >
                Add New Business
            </Text>
            <Text
                style={{
                    fontFamily: 'regular',
                    color: Colors.GRAY
                }}
            >
                Fill all details in order to add new business
            </Text>
            
            <TouchableOpacity
                style={{
                    marginTop: 20
                }}
                onPress={() => onImagePick()}
            >
                { !image ? 
                    <Image
                        source={require('../../assets/images/placeholder.png')}
                        style={{
                            width: 100,
                            height: 100
                        }}
                    />
                    :
                    <Image
                        source={{ uri: image }}
                        style={{
                            width: 100,
                            height: 100,
                            borderRadius: 15
                        }}
                    />
                }
            </TouchableOpacity>

            <View>
                <TextInput
                    placeholder='Name'
                    onChangeText={(v) => setName(v)}
                    style={{
                        padding: 10,
                        borderWidth: 1,
                        borderRadius: 15,
                        fontSize: 17,
                        fontFamily: 'regular',
                        marginTop: 20,
                        borderColor: Colors.PRIMARY
                    }}
                />
                <TextInput
                    placeholder='Address'
                    onChangeText={(v) => setAddress(v)}
                    style={{
                        padding: 10,
                        borderWidth: 1,
                        borderRadius: 15,
                        fontSize: 17,
                        fontFamily: 'regular',
                        marginTop: 10,
                        borderColor: Colors.PRIMARY
                    }}
                />
                <TextInput
                    placeholder='Contact'
                    onChangeText={(v) => setContact(v)}
                    style={{
                        padding: 10,
                        borderWidth: 1,
                        borderRadius: 15,
                        fontSize: 17,
                        fontFamily: 'regular',
                        marginTop: 10,
                        borderColor: Colors.PRIMARY
                    }}
                />
                <TextInput
                    placeholder='Website'
                    onChangeText={(v) => setWebsite(v)}
                    style={{
                        padding: 10,
                        borderWidth: 1,
                        borderRadius: 15,
                        fontSize: 17,
                        fontFamily: 'regular',
                        marginTop: 10,
                        borderColor: Colors.PRIMARY
                    }}
                />
                <TextInput
                    placeholder='About'
                    onChangeText={(v) => setAbout(v)}
                    multiline
                    numberOfLines={3}
                    style={{
                        padding: 10,
                        borderWidth: 1,
                        borderRadius: 15,
                        fontSize: 17,
                        fontFamily: 'regular',
                        marginTop: 10,
                        verticalAlign: 'top',
                        borderColor: Colors.PRIMARY
                    }}
                />

                <View
                    style={{
                        borderWidth: 1,
                        borderRadius: 15,
                        marginTop: 10,
                        borderColor: Colors.PRIMARY
                    }}
                >
                    <RNPickerSelect
                        onValueChange={(value) => setCategory(value)}
                        items={categoryList}
                    />
                </View>
            </View>

            <View style={{ height: 120 }}>
                <TouchableOpacity
                    disabled={loading}
                    onPress={() => onAddNewBusiness()}
                    style={{
                        padding: 15,
                        backgroundColor: Colors.PRIMARY,
                        borderRadius: 15,
                        marginTop: 20
                    }}
                >
                    { loading ?
                        <ActivityIndicator size={'large'} color={'#fff'} />
                        :
                        <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'medium' }}>Add New Business</Text>
                    }
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
}

/**



 */