import { router } from 'expo-router';
import { ImageBackground, Text, TouchableOpacity, View } from 'react-native';

export default function Onboarding() {
  return (
    <ImageBackground
      source={require('../assets/images/z.jpg')}
      style={{ flex: 1 }}
      resizeMode="cover"
      imageStyle={{ 
      alignSelf: 'center',
      left:-200}}
    >
      {/* overlay */}
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.3)',
          justifyContent: 'flex-end',
          padding: 20,
        }}
      >
        <Text
          style={{
            color: '#fff',
            fontSize: 30,
            fontWeight: 'bold',
          }}
        >
          Welcome to our store
        </Text>

        <Text
          style={{
            color: '#fff',
            marginTop: 10,
          }}
        >
          Get your groceries in as fast as one hour
        </Text>

        <TouchableOpacity
          onPress={() => router.push('/signin')}
          style={{
            backgroundColor: '#53B175',
            padding: 16,
            borderRadius: 15,
            alignItems: 'center',
            marginTop: 30,
            marginBottom: 30,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}