import React, { useState } from 'react';
import { Button, KeyboardAvoidingView, TextInput, StyleSheet } from 'react-native';

interface TaskFormProps {
  onAddTask: (task: { id: string; title: string; completed: boolean }) => void;
}

const TaskForm = ({ onAddTask }: TaskFormProps) => {
  const [text, setText] = useState('');

  const handleAddTask = () => {
    if (text.trim()) {
      const newTask = {
        id: Math.random().toString(),
        title: text,
        completed: false,
      };
      onAddTask(newTask);
      setText('');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task"
        value={text}
        onChangeText={setText}
      />
      <Button title="Add" onPress={handleAddTask} />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  form: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    borderRadius: 8,
    backgroundColor: 'white',
  },
});

export default TaskForm;