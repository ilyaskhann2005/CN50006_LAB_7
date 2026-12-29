// Week 11: a small React Native (Expo) app for Android and iOS.
// Name: Muhammad Ilyas   ID: u2997352
//
// It uses the same React ideas as the web labs: components, props, state,
// and Context. Only the building blocks change: View, Text, Button and
// FlatList replace div, p, button and ul.

import React, { createContext, useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

// ----- Context: shares the student name with every screen part -----
const UserContext = createContext('Muhammad Ilyas');

function Header() {
  const user = useContext(UserContext);
  return <Text style={styles.title}>Hello, {user}</Text>;
}

// ----- Counter (useState) -----
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Counter: {count}</Text>
      <View style={styles.row}>
        <Button title="+1" onPress={() => setCount(count + 1)} />
        <Button title="-1" onPress={() => setCount(count - 1)} />
        <Button title="Reset" onPress={() => setCount(0)} />
      </View>
    </View>
  );
}

// ----- Task list (array state, TextInput, FlatList) -----
function Tasks() {
  const [text, setText] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (text.trim() === '') return;
    setTasks([...tasks, { id: String(Date.now()), title: text.trim() }]);
    setText('');
  };

  const removeTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Tasks ({tasks.length})</Text>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="New task"
      />
      <Button title="Add task" onPress={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskRow}>
            <Text style={styles.taskText}>{item.title}</Text>
            <Button title="Delete" onPress={() => removeTask(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

export default function App() {
  return (
    <UserContext.Provider value="Muhammad Ilyas">
      <SafeAreaView style={styles.container}>
        <Header />
        <Counter />
        <Tasks />
      </SafeAreaView>
    </UserContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  heading: { fontSize: 18, marginBottom: 8 },
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
  input: { borderWidth: 1, borderColor: '#999', padding: 8, marginBottom: 8, borderRadius: 4 },
  taskRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  taskText: { fontSize: 16 },
});
