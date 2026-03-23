import { FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import colors from './constants/colors';

export default function SignIn() {
  return (
    <View style={{ flex:1, backgroundColor:'#fff' }}>

      {/* ẢNH TRÊN */}
      <Image
        source={require('../assets/images/bbb.jpg')}
        style={{ width:'100%', height:280 }}
        resizeMode="cover"
      />

      {/* NỘI DUNG */}
      <View style={{
        flex:1,
        padding:20,
        justifyContent:'space-between'
      }}>

        {/* PHẦN TRÊN */}
        <View>

          {/* TEXT */}
          <Text style={{
            fontSize:24,
            fontWeight:'bold',
            marginTop:10
          }}>
            Get your groceries with nectar
          </Text>

          {/* ẢNH NHỎ (DÀI NGANG NÚT) */}
          <Image
            source={require('../assets/images/ccc.jpg')}
            style={{
              width:'100%',    
              height:55,
              marginTop:25,
              borderRadius:5
            }}
              resizeMode="contain" 
          />

        </View>

        {/* PHẦN DƯỚI */}
        <View>

          {/* OR LOGIN */}
          <TouchableOpacity
            onPress={() => router.push('/phone')}
            style={{ alignItems:'center', marginBottom:20 }}
          >
            <Text style={{ color:colors.primary }}>
              Or login with phone
            </Text>
          </TouchableOpacity>

          {/* GOOGLE */}
          <TouchableOpacity
            style={{
              backgroundColor:'#5383EC',
              padding:16,
              borderRadius:15,
              flexDirection:'row',
              alignItems:'center',
              justifyContent:'center',
            }}
          >
            <FontAwesome name="google" size={20} color="#fff" />
            <Text style={{ color:'#fff', marginLeft:10 }}>
              Continue with Google
            </Text>
          </TouchableOpacity>

          {/* FACEBOOK */}
          <TouchableOpacity
            style={{
              backgroundColor:'#4A66AC',
              padding:16,
              borderRadius:15,
              flexDirection:'row',
              alignItems:'center',
              justifyContent:'center',
              marginTop:15
            }}
          >
            <FontAwesome name="facebook" size={20} color="#fff" />
            <Text style={{ color:'#fff', marginLeft:10 }}>
              Continue with Facebook
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </View>
  );
}