// src/components/Tasks.tsx

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { CheckIcon, ChevronRightIcon, TrashIcon } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import Button from './Button';

// Definindo a "forma" de um objeto de tarefa
export type TaskType = {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
};

// Definindo os tipos para as props
type Props = {
  tasks: TaskType[];
  onTaskClick: (taskId: string) => void;
  onDeleteTaskClick: (taskId: string) => void;
};

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }: Props) {
  const navigation = useNavigation<any>();

  function onSeeDetailsClick(task: TaskType) {
    navigation.navigate('Task', {
      title: task.title,
      description: task.description,
    });
  }

  const renderItem = ({ item: task }: { item: TaskType }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity
        onPress={() => onTaskClick(task.id)}
        style={styles.taskButton}
      >
        {task.isCompleted && <CheckIcon color="white" size={16} />}
        <Text
          style={[
            styles.taskText,
            task.isCompleted && styles.completedTaskText,
          ]}
        >
          {task.title}
        </Text>
      </TouchableOpacity>
      <Button onPress={() => onSeeDetailsClick(task)}>
        <ChevronRightIcon color="white" size={20} />
      </Button>
      <Button onPress={() => onDeleteTaskClick(task.id)}>
        <TrashIcon color="white" size={20} />
      </Button>
    </View>
  );

  return (
    <FlatList
      data={tasks}
      renderItem={renderItem}
      keyExtractor={task => task.id}
      style={styles.list}
      // Aplicando o estilo do StyleSheet aqui
      contentContainerStyle={styles.listContentContainer}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 24,
    backgroundColor: '#e2e8f0',
    borderRadius: 6,
  },
  // Adicionando o novo estilo para o contentContainer
  listContentContainer: {
    gap: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  taskButton: {
    backgroundColor: '#94a3b8',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    borderRadius: 6,
  },
  completedTaskText: {
    textDecorationLine: 'line-through',
  },
  taskText: {
    color: 'white',
    textAlign: 'left',
  },
});

export default Tasks;
