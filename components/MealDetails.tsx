import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface IMealDetails {
  duration: string;
  complexity: string;
  affordability: string;
  style?: any;
  textStyle?: any;
}

function MealDetails({
  duration,
  complexity,
  affordability,
  style,
  textStyle,
}: IMealDetails) {
  return (
    <View style={[styles.details, style]}>
      <Text style={textStyle}>{duration}m</Text>
      <Text style={textStyle}>{complexity.toUpperCase()}</Text>
      <Text style={textStyle}>{affordability.toUpperCase()}</Text>
    </View>
  );
}
export default MealDetails;

const styles = StyleSheet.create({
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 8,
  },
});
