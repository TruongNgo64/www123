import { View, Text } from 'react-native';
import { useEffect } from 'react';
import { router } from 'expo-router';

export default function Index() {
  useEffect(() => {
    setTimeout(() => {
      router.replace('/onboarding');
    }, 2000);
  }, []);

  return (
    <View style={{
      flex:1,
      backgroundColor:'#53B175',
      justifyContent:'center',
      alignItems:'center'
    }}>
      <Text style={{ color:'#fff', fontSize:36, fontWeight:'bold' }}>
        nectar
      </Text>
    </View>
  );
}