import { Button, ButtonGroup } from '@rneui/themed';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type QuestionType = 'multiple-choice' | 'multiple-answer' | 'true-false';

type Question = {
  prompt: string;
  type: QuestionType;
  choices: string[];
  correct: number | number[];
};

type Answer = number | number[] | null;

const questions: Question[] = [
  {
    prompt: 'Which of the following is a track in the UCF Digital Media BA?',
    type: 'multiple-choice',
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
    type: 'multiple-answer',
    choices: ['Green', 'Black', 'Gold', 'Blue'],
    correct: [1, 2],
  },
  {
    prompt: 'True or false: The sky is blue.',
    type: 'true-false',
    choices: ['True', 'False'],
    correct: 0,
  },
];

export default function QuestionScreen() {
  const [index, setIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selected, setSelected] = useState<number | number[] | undefined>(undefined);

  const q = questions[index];

  const handleChoiceChange = (value: number | number[]) => {
    setSelected(value);
  };

  const handleNext = () => {
    const newAnswers: Answer[] = [...answers];
    newAnswers[index] = selected ?? null;

    if (index === questions.length - 1) {
      router.push({
        pathname: '/summary',
        params: { answers: JSON.stringify(newAnswers) },
      });
    } else {
      setAnswers(newAnswers);
      setIndex(index + 1);
      setSelected(
        questions[index + 1]?.type === 'multiple-answer' ? [] : undefined
      );
    }
  };

  const canGoNext =
    q.type === 'multiple-answer'
      ? Array.isArray(selected) && selected.length > 0
      : typeof selected === 'number';

  return (
    <View style={styles.container}>
      <Text style={styles.questionText}>{q.prompt}</Text>

      <ButtonGroup
  {...({ testID: 'choices' } as any)}
  buttons={q.choices}
  selectedIndex={
    q.type !== 'multiple-answer'
      ? (selected as number | undefined)
      : undefined
  }
  selectedIndexes={
    q.type === 'multiple-answer'
      ? (selected as number[] | undefined)
      : undefined
  }
  onPress={handleChoiceChange}
  selectMultiple={q.type === 'multiple-answer'}
  vertical
  containerStyle={styles.groupContainer}
  buttonStyle={styles.groupButton}
  selectedButtonStyle={styles.selectedButton}
  textStyle={styles.groupText}
  selectedTextStyle={styles.selectedText}
/>
  
      <Button
        testID="next-question"
        title={index === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        onPress={handleNext}
        disabled={!canGoNext}
        buttonStyle={styles.nextButton}
        disabledStyle={styles.disabledButton}
        titleStyle={styles.nextButtonText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 40,
    backgroundColor: '#fcfaf6',
  },
  questionText: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 18,
    color: '#2f2b27',
  },
  groupContainer: {
    marginBottom: 18,
    borderColor: '#ddd6cb',
  },
  groupButton: {
    backgroundColor: '#fffdf9',
  },
  selectedButton: {
    backgroundColor: '#7fa37f', // your soft green
  },
  groupText: {
    color: '#3f3a34',
    fontSize: 16,
  },
  selectedText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  nextButton: {
    backgroundColor: '#cba46c', // warm gold
  },
  nextButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  disabledButton: {
    backgroundColor: '#cfc8bf',
  },
});