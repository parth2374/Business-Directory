import { View, Text, Image, Button, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import * as WebBrowser from "expo-web-browser";
import { Link } from "expo-router";
import { useOAuth } from "@clerk/clerk-expo";
import * as Linking from "expo-linking"

export const useWarmUpBrowser = () => {
    React.useEffect(() => {
        // Warm up the android browser to improve UX
        // https://docs.expo.dev/guides/authentication/#improving-user-experience
        void WebBrowser.warmUpAsync();
        return () => {
            void WebBrowser.coolDownAsync();
        };
    }, []);
};

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {

    useWarmUpBrowser();

    const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });

    const onPress = React.useCallback(async () => {
        try {
            const { createdSessionId, signIn, signUp, setActive } = await startOAuthFlow({ redirectUrl: Linking.createURL("/dashboard", { scheme: "myapp" })});
        
            if (createdSessionId) {
                setActive({ session: createdSessionId });
            } else {
                // Use signIn or signUp for next steps such as MFA
            }
        } catch (err) {
            console.error("OAuth error", err);
        }
    }, []);

    return (
        <View>
            <View>
                <Image
                    source={require('./../assets/images/Poster.png')}
                    style={{
                        width: '100%',
                        height: '80%'            
                    }}
                />
            </View>

            <View style={styles.subContainer}>
                <Text
                    style={{
                        fontSize: 28,
                        fontFamily: 'bold',
                        textAlign: 'center',
                        paddingTop: 15
                    }}
                >
                    Your Ultimate <Text style={{ color: Colors.PRIMARY }}>Community </Text><Text style={{ color: Colors.BLUE }}>Business Blend</Text> App
                </Text>
                <Text
                    style={{
                        fontSize: 15,
                        fontFamily: 'regular',
                        textAlign: 'center',
                        marginVertical: 15,
                        width: '90%',
                        marginStart: 15,
                        color: Colors.GRAY,
                        marginTop: 20
                    }}
                >
                    Find your favourite business near you and post your own business to your community.
                </Text>
                <TouchableOpacity style={ styles.btn } onPress={onPress}>
                    <Text style={{ textAlign: 'center', color: '#fff', fontFamily: 'regular' }}>Let's Get Started</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  subContainer: {
    backgroundColor: '#fff',
    marginTop: -140,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingTop: 20
  },
  btn: {
    backgroundColor: Colors.PRIMARY,
    padding: 16,
    borderRadius: 99,
    marginTop: 30,
    width: '80%',
    marginStart: 30
  }
})