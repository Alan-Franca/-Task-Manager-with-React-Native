// src/components/Title.tsx

import React from 'react';
import { Text, StyleSheet } from 'react-native';

// Definindo os tipos para as props
type Props = {
  children: React.ReactNode;
};

// Aplicando os tipos às props
function Title({ children }: Props) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    color: '#f1f5f9',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Title;
