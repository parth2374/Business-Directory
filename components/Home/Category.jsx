import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors } from '@/constants/Colors'
import { collection, getDocs, query } from 'firebase/firestore';
import CategoryItem from './../Home/CategoryItem'
import { db } from '@/configs/FirebaseConfig';
import { useRouter } from 'expo-router';

export default function Category({ explore=false, onCategorySelect }) {

    const router = useRouter();
    const [categoryList, setCategoryList] = useState([]);
    useEffect(() => {
        GetCategoryList();
    }, [])
    const GetCategoryList = async () => {
        setCategoryList([]);
        const q = query(collection(db, 'Category'));
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
            setCategoryList(prev=>[...prev, doc.data()])
        })
    }

    const onCategoryPressHandler = (item) => {
        if (!explore) {
            router.push('/businesslist/'+item.name)
        } else {
            onCategorySelect(item?.name);
        }
    }

    return (
        <View>
            { !explore && <View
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
                    Category
                </Text>

                <Text
                    style={{
                        color: Colors.PRIMARY,
                        fontFamily: 'medium',
                        marginTop: 5
                    }}
                >
                    Top Category
                </Text>
            </View> }

            <FlatList
                data={categoryList}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                style={{ paddingLeft: 20 }}
                renderItem={({ item, index }) => (
                    <CategoryItem onCategoryPress={(category) => onCategoryPressHandler(item)} category={item} key={index} />
                )}
            />
        </View>
    )
}