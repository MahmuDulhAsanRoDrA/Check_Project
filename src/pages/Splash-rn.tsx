import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Splash = () => {
  return (
    <View style={styles.container}>
      <Ionicons name="shield-checkmark" size={80} color="#0EA5E9" />
      <Text style={styles.title}>SecureYou</Text>
      <ActivityIndicator size="large" color="#0EA5E9" style={styles.loader} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 16,
  },
  loader: {
    marginTop: 24,
  },
});

export default Splash;
