// src/pages/HomePage.tsx

import { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import AddTasks from '../components/AddTasks';
import Tasks, { TaskType } from '../components/Tasks'; // Importando o tipo
import { v4 } from 'uuid';
import Title from '../components/Title';
import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-get-random-values'; // Import para o uuid funcionar

function HomePage() {
  // Dizendo ao useState que ele vai guardar um array de TaskType
  const [tasks, setTasks] = useState<TaskType[]>([]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem('tasks');
        if (storedTasks !== null) {
          setTasks(JSON.parse(storedTasks));
        }
      } catch (error) {
        console.error('Falha ao carregar as tarefas.', error);
      }
    };
    loadTasks();
  }, []);

  useEffect(() => {
    const saveTasks = async () => {
      try {
        await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
      } catch (error) {
        console.error('Falha ao salvar as tarefas.', error);
      }
    };
    saveTasks();
  }, [tasks]);

  function onTaskClick(taskId: string) {
    const newTasks = tasks.map(task => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskId: string) {
    const newTasks = tasks.filter(task => task.id !== taskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title: string, description: string) {
    const newTask: TaskType = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Title>Gerenciador de Tarefas</Title>
        <AddTasks onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#64748b',
  },
  content: {
    padding: 24,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    gap: 16,
  },
});

export default HomePage;