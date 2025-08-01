import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

const students = ['Alice', 'Bob', 'Charlie'];

const getStudentActivity = () => 
  students.length > 0 
    ? `There are ${students.length} students active.` 
    : 'No students are active.';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <Text>{getStudentActivity()}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});