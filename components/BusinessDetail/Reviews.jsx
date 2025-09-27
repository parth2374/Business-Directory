import { View, Text, TextInput, TouchableOpacity, ToastAndroid, Image } from 'react-native'
import React, { useState } from 'react'
import { Rating } from 'react-native-ratings'
import { Colors } from '../../constants/Colors';
import { useUser } from '@clerk/clerk-expo';
import { arrayUnion, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../configs/FirebaseConfig';

export default function Reviews({ business }) {

    const [rating, setRating] = useState(4);
    const [userInput, setUserInput] = useState();
    const { user } = useUser();

    const onSubmit = async () => {
        const docRef = doc(db, 'BusinessList', business?.id)
        await updateDoc(docRef, {
            reviews: arrayUnion({
                rating: rating,
                comment: userInput,
                userName: user?.fullName,
                userImage: user?.imageUrl,
                userEmail: user?.primaryEmailAddress?.emailAddress
            })
        })

        ToastAndroid.show('Comment added Successfully!', ToastAndroid.BOTTOM)
    }

    return (
        <View
            style={{
                padding: 20
            }}
        >
            <Text
                style={{
                    fontFamily: 'bold',
                    fontSize: 20
                }}
            >
                Feedback
            </Text>

            <View>
                <Rating
                    imageSize={30}
                    showRating
                    onFinishRating={(rating) => setRating(rating)}
                    style={{ paddingVertical: 10 }}
                />
                <TextInput
                    placeholder='Write your comment...'
                    numberOfLines={3}
                    onChangeText={(value) => setUserInput(value)}
                    style={{
                        borderWidth: 1,
                        padding: 10,
                        borderRadius: 10,
                        borderColor: Colors.GRAY,
                        textAlignVertical: 'top',
                        fontFamily: 'regular'
                    }}
                />
                <TouchableOpacity
                    disabled={!userInput}
                    onPress={() => onSubmit()}
                    style={{
                        padding: 10,
                        backgroundColor: Colors.PRIMARY,
                        borderRadius: 16,
                        marginTop: 15
                    }}
                >
                    <Text
                        style={{
                            fontFamily: 'regular',
                            color: '#fff',
                            textAlign: 'center'
                        }}
                    >
                        Submit
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Display Previous Reviews */}
            <View>
                <Text
                    style={{
                        fontFamily: 'bold',
                        fontSize: 20,
                        marginTop: 50
                    }}
                >
                    Reviews
                </Text>
            </View>
            { !business?.reviews ?
                <View style={{ alignItems: 'center' }}>
                    <Image
                        source={{ uri: 'https://plus.unsplash.com/premium_photo-1682310096066-20c267e20605?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZXJyb3J8ZW58MHx8MHx8fDA%3D' }}
                        style={{
                            marginTop: 10,
                            width: '80%',
                            height: 100,
                            borderRadius: 15
                        }}
                    />
                    <Text
                        style={{
                            color: '#fff',
                            position: 'absolute',
                            marginTop: 50,
                            paddingRight: 130,
                            fontFamily: 'bold'
                        }}
                    >
                        No Reviews
                    </Text>
                </View>
                :
                <View>
                    { business?.reviews?.map((item, index) => (
                        <View
                            style={{
                                display: 'flex',
                                flexDirection: 'row',
                                gap: 20,
                                padding: 10,
                                borderWidth: 1,
                                borderColor: Colors.GRAY,
                                borderRadius: 15,
                                marginTop: 10
                            }}
                        >
                            <Image
                                source={{ uri: item?.userImage }}
                                style={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: 99,
                                    marginTop: 4
                                }}
                            />
                            <View
                                style={{
                                    display: 'flex',
                                    gap: 10
                                }}
                            >
                                <Text
                                    style={{
                                        fontFamily: 'medium'
                                    }}
                                >
                                    {item?.userName}
                                </Text>
                                <Rating
                                    imageSize={20}
                                    ratingCount={item?.rating}
                                    style={{
                                        alignItems: 'flex-start'
                                    }}

                                />
                                <Text
                                    style={{
                                        fontFamily: 'regular',
                                        width: 230
                                    }}
                                >
                                    {item?.comment}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>
            }
        </View>
    )
}