import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextStyle, View } from 'react-native';

type Question = {
  prompt: string;
  choices: string[];
  correct: number | number[];
};

type Answer = number | number[] | null;

const questions: Question[] = [
  {
    prompt: 'Which of the following is a track in the UCF Digital Media BA?',
    choices: [
      'Web Design',
      'Game Design',
      'Both Web Design and Game Design',
      'None of the above',
    ],
    correct: 2,
  },
  {
    prompt: "Which of the following are UCF's school colors? Select all that apply.",
    choices: ['Green', 'Black', 'Gold', 'Blue'],
    correct: [1, 2],
  },
  {
    prompt: 'True or false: The sky is blue.',
    choices: ['True', 'False'],
    correct: 0,
  },
];

export default function SummaryScreen() {
  const params = useLocalSearchParams();
  const answersParam = typeof params.answers === 'string' ? params.answers : '[]';
  const userAnswers: Answer[] = JSON.parse(answersParam);

  const isCorrect = (question: Question, answer: Answer): boolean => {
    if (Array.isArray(question.correct)) {
      if (!Array.isArray(answer)) return false;
      return JSON.stringify([...answer].sort()) === JSON.stringify([...question.correct].sort());
    }

    return answer === question.correct;
  };

  const score = questions.reduce((total, question, i) => {
    return isCorrect(question, userAnswers[i]) ? total + 1 : total;
  }, 0);

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.wrapper}>
        <Text style={styles.title}>Summary</Text>

        <Text testID="total" style={styles.scoreText}>
          Score: {score}/{questions.length}
        </Text>

        {questions.map((question, i) => (
          <View key={i} style={styles.questionBlock}>
            <Text style={styles.questionText}>{question.prompt}</Text>

            {question.choices.map((choice, j) => {
              const correct = Array.isArray(question.correct)
                ? question.correct.includes(j)
                : question.correct === j;

              const selected = Array.isArray(userAnswers[i])
                ? (userAnswers[i] as number[]).includes(j)
                : userAnswers[i] === j;

              const choiceStyle: TextStyle[] = [styles.choiceText];

              if (correct) {
                choiceStyle.push(styles.correctText);
              }

              if (selected && !correct) {
                choiceStyle.push(styles.strikeText);
              }

              if (selected && correct) {
                choiceStyle.push(styles.boldText);
              }

              return (
                <Text key={j} style={choiceStyle}>
                  {choice}
                </Text>
              );
            })}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingVertical: 40,
    backgroundColor: '#fcfaf6',
  },
  wrapper: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
    color: '#2f2b27',
  },
  scoreText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 28,
    color: '#2f2b27',
  },
  questionBlock: {
    width: '100%',
    marginBottom: 24,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#2f2b27',
  },
  choiceText: {
    fontSize: 16,
    marginBottom: 4,
    color: '#4a443d',
  },
  correctText: {
    color: '#6d9b6d',
  },
  boldText: {
    fontWeight: '700',
  },
  strikeText: {
    textDecorationLine: 'line-through',
  },
});