import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, View, Text, Alert } from 'react-native';
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem('tasks');
      const parsedTasks: Task[] = storedTasks ? JSON.parse(storedTasks) : [];
      setTasks(parsedTasks);
    } catch (error) {
      Alert.alert('Error loading tasks');
    }
  };

  useEffect(() => {
    if (tasks.length > 0) {
      AsyncStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <View style={styles.container}>
      <TaskForm onAddTask={(task) => setTasks([...tasks, task])} />
      <ScrollView style={styles.scrollview}>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            toggleTask={() => toggleTask(task.id)}
            removeTask={() => removeTask(task.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
  },
  scrollview: {
    marginTop: 10,
  },
});
