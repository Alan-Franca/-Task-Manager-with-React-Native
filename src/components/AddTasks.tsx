// src/components/AddTasks.tsx

import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import Input from './Input';

// Definindo os tipos para as props
type Props = {
  onAddTaskSubmit: (title: string, description: string) => void;
};

function AddTasks({ onAddTaskSubmit }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAddTask = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    onAddTaskSubmit(title, description);
    setTitle('');
    setDescription('');
  };

  return (
    <View style={styles.container}>
      <Input
        placeholder="Título da tarefa"
        value={title}
        onChangeText={setTitle}
      />
      <Input
        placeholder="Descrição da tarefa"
        value={description}
        onChangeText={setDescription}
      />
      <TouchableOpacity style={styles.button} onPress={handleAddTask}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 24,
    backgroundColor: '#e2e8f0',
    borderRadius: 6,
  },
  button: {
    backgroundColor: '#64748b',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default AddTasks;
