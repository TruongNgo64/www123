import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import colors from './constants/colors';

export default function Location() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>

      {/* Map trên */}
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 40,
        }}
      >
        <Image
          source={require('../assets/images/map.jpg')}
          style={{
            width: '40%',   // giảm 10%
            height: 315,    // giảm 10%
            borderRadius: 20,
          }}
          resizeMode="contain"
        />
      </View>

      {/* Card cố định dưới */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          backgroundColor: '#fff',
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -5 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 10,
          maxHeight: '70%',   // card chiếm tối đa 70% màn hình
        }}
      >
        <ScrollView
          contentContainerStyle={{ padding: 20, paddingTop: 40, paddingBottom: 40 }}
        >
          {/* ICON */}
          <View style={{ alignItems: 'center', marginTop: -30 }}>
            <View
              style={{
                width: 70,
                height: 70,
                borderRadius: 35,
                backgroundColor: '#EAF7EE',
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowRadius: 5,
                elevation: 5,
              }}
            >
              <Ionicons name="location" size={30} color={colors.primary} />
            </View>
          </View>

          <Text style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginTop: 10 }}>
            Select Your Location
          </Text>

          <Text style={{ color: colors.gray, textAlign: 'center', marginTop: 8, lineHeight: 20 }}>
            Switch on your location to stay in tune with what’s happening in your area
          </Text>

          <View style={{ marginTop: 30 }}>
            <Text style={{ color: colors.gray, fontSize: 12 }}>Your Zone</Text>
            <TouchableOpacity
              style={{
                borderBottomWidth: 1,
                borderColor: '#E2E2E2',
                paddingVertical: 12,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text>Select your zone</Text>
              <Ionicons name="chevron-down" size={18} color="#999" />
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: 20 }}>
            <Text style={{ color: colors.gray, fontSize: 12 }}>Your Area</Text>
            <TouchableOpacity
              style={{
                borderBottomWidth: 1,
                borderColor: '#E2E2E2',
                paddingVertical: 12,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text>Select your area</Text>
              <Ionicons name="chevron-down" size={18} color="#999" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              padding: 18,
              borderRadius: 15,
              alignItems: 'center',
              marginTop: 40,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
              Submit
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}