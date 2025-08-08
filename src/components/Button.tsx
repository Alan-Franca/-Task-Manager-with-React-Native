// src/components/Button.tsx

import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';

// Herda todas as propriedades de um TouchableOpacity padrão
type Props = React.ComponentProps<typeof TouchableOpacity>;

function Button(props: Props) {
  return (
    <TouchableOpacity {...props} style={[styles.button, props.style]}>
      {props.children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#94a3b8',
    padding: 8,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Button;
