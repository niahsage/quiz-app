import { Button } from '@rneui/themed';
import { router, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>
        <Text style={styles.title}>Quiz App</Text>
        <Text style={styles.subtitle}>Press below to begin.</Text>

        <Button
          title="Start Quiz"
          onPress={() => router.push('/question')}
          buttonStyle={styles.button}
          titleStyle={styles.buttonText}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fcfaf6',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#3f3a34',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b655d',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#cba46c',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});