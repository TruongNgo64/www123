import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import colors from './constants/colors';

export default function OTP() {
  return (
    <View style={{ flex:1, padding:20, backgroundColor:'#fff' }}>

      <Text style={{ fontSize:20, marginTop:60 }}>
        Enter your 4-digit code
      </Text>

      <TextInput
        placeholder="----"
        keyboardType="numeric"
        style={{
          borderBottomWidth:1,
          marginTop:20,
          fontSize:18,
          padding:10
        }}
      />

      <TouchableOpacity
        onPress={() => router.push('/location')}
        style={{
          backgroundColor:colors.primary,
          width:65,
          height:65,
          borderRadius:35,
          justifyContent:'center',
          alignItems:'center',
          position:'absolute',
          bottom:40,
          right:20
        }}
      >
        <Ionicons name="arrow-forward" size={28} color="#fff" />
      </TouchableOpacity>

    </View>
  );
}