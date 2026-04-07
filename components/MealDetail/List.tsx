import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function List({ data }: any) {
  return data.map((dataPoint: string) => (
    <View key={dataPoint} style={styles.listItem}>
      <Text style={styles.itemText}>{dataPoint}</Text>
    </View>
  ));
}

export default List;

const styles = StyleSheet.create({
  listItem: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginVertical: 4,
    marginHorizontal: 12,
    backgroundColor: '#4b0808',
  },
  itemText: {
    color: '#ff9900cf',
    textAlign: 'center',
  },
});
