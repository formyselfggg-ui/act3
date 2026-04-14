import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';

interface TaskCardProps {
  task: { id: string; title: string; completed: boolean };
  toggleTask: () => void;
  removeTask: () => void;
}

const TaskCard = ({ task, toggleTask, removeTask }: TaskCardProps) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={toggleTask}>
        <Text style={task.completed ? styles.completed : null}>{task.title}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={removeTask}>
        <Text style={styles.delete}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: 'white',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  delete: {
    marginLeft: 10,
    color: 'red',
  },
});

export default TaskCard;