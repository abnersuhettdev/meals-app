import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function Subtitle({ subtitle }: any) {
  return (
    <View style={styles.subtitleContainer}>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

export default Subtitle;

const styles = StyleSheet.create({
  subtitle: {
    color: '#9a2727e4',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitleContainer: {
    padding: 6,
    marginVertical: 4,
    marginHorizontal: 12,
    borderBottomColor: '#9a2727e4',
    borderBottomWidth: 2,
  },
});
