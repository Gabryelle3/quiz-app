import "react-native-gesture-handler";
import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

/*
quiz questions
(each worth 1 point)
*/
const QUESTIONS = [
  {
    prompt: "what animal is the biggest alive?",
    type: "multiple-choice",
    choices: ["blue whale", "elephant", "giraffe", "shark"],
    correct: 0,
  },
  {
    prompt: "what color is a sunflower?",
    type: "multiple-choice",
    choices: ["blue", "yellow", "red", "green"],
    correct: 1,
  },
  {
    prompt: "what does a pig sound like?",
    type: "multiple-choice",
    choices: ["moo", "woof", "oink", "meow"],
    correct: 2,
  },
];

/* ================= QUESTION SCREEN ================= */
function QuestionScreen({ navigation, route }) {
  const { index = 0, answers = [] } = route.params || {};

  const q = QUESTIONS[index];
  const [selected, setSelected] = useState(null);

  const pick = (i) => setSelected(i);

  const next = () => {
    const isCorrect = selected === q.correct;

    const updated = [
      ...answers,
      {
        question: q.prompt,
        choices: q.choices,
        selected,
        correct: q.correct,
        isCorrect,
      },
    ];

    if (index + 1 >= QUESTIONS.length) {
      navigation.replace("Summary", { answers: updated });
    } else {
      navigation.push("Question", {
        index: index + 1,
        answers: updated,
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{q.prompt}</Text>

      {q.choices.map((c, i) => (
        <Pressable
          key={i}
          onPress={() => pick(i)}
          style={[
            styles.choice,
            selected === i && styles.selected,
          ]}
        >
          <Text>{c}</Text>
        </Pressable>
      ))}

      <Pressable
        testID="next-question"
        onPress={next}
        style={styles.nextButton}
      >
        <Text style={styles.nextButtonText}>next question</Text>
      </Pressable>
    </View>
  );
}

/* ================= SUMMARY SCREEN ================= */
function SummaryScreen({ navigation, route }) {
  const { answers } = route.params;

  const score = answers.filter((a) => a.isCorrect).length;

  const restart = () => {
    navigation.reset({
      index: 0,
      routes: [
        {
          name: "Question",
          params: { index: 0, answers: [] },
        },
      ],
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text testID="total" style={styles.score}>
        total score: {score} / {answers.length}
      </Text>

      {answers.map((a, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.title}>{a.question}</Text>

          {a.choices.map((c, idx) => {
            const isCorrect = idx === a.correct;
            const isSelected = idx === a.selected;

            return (
              <Text
                key={idx}
                style={[
                  isCorrect && styles.bold,
                  isSelected && !isCorrect && styles.strike,
                ]}
              >
                {c}
              </Text>
            );
          })}

          <Text>{a.isCorrect ? "correct" : "incorrect"}</Text>
        </View>
      ))}

      {/* restart button */}
      <Pressable onPress={restart} style={styles.restartButton}>
        <Text style={styles.restartText}>restart quiz</Text>
      </Pressable>
    </ScrollView>
  );
}

/* ================= APP ================= */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="Question"
          component={QuestionScreen}
          initialParams={{ index: 0, answers: [] }}
        />
        <Stack.Screen name="Summary" component={SummaryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },

  choice: {
    padding: 12,
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 6,
  },

  selected: {
    backgroundColor: "#ffd1e8",
  },

  card: {
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
  },

  score: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  bold: {
    fontWeight: "bold",
  },

  strike: {
    textDecorationLine: "line-through",
  },

  nextButton: {
    backgroundColor: "#ff4da6",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  nextButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  restartButton: {
    backgroundColor: "#333",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  restartText: {
    color: "white",
    fontWeight: "bold",
  },
});