// src/pages/TaskPage.tsx

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { ChevronLeftIcon } from 'lucide-react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Title from '../components/Title';

// Definindo os tipos para os parâmetros da rota
type TaskPageRouteParams = {
  Task: {
    title: string;
    description: string;
  };
};

function TaskPage() {
  const navigation = useNavigation();
  // Aplicando o tipo à rota
  const route = useRoute<RouteProp<TaskPageRouteParams, 'Task'>>();
  const { title, description } = route.params;

  function onBackClick() {
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBackClick} style={styles.backButton}>
            <ChevronLeftIcon color="#f1f5f9" />
          </TouchableOpacity>
          <Title>Detalhes da Tarefa</Title>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#64748b',
  },
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    gap: 16,
  },
  header: {
    width: '100%',
    maxWidth: 500,
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  detailsContainer: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#e2e8f0',
    padding: 16,
    borderRadius: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#475569',
  },
  description: {
    color: '#475569',
  },
});

export default TaskPage;
