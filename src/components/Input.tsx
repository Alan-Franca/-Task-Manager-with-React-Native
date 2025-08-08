// src/components/Input.tsx

import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

// Herda todas as propriedades de um TextInput padrão
type Props = React.ComponentProps<typeof TextInput>;

function Input(props: Props) {
  return (
    <TextInput style={styles.input} placeholderTextColor="#94a3b8" {...props} />
  );
}

const styles = StyleSheet.create({
  input: {
    borderColor: '#cbd5e1',
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    color: '#475569',
  },
});

export default Input;
