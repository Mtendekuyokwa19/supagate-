import { Image } from "expo-image";
import { Platform, StyleSheet, Button } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { View, Text } from "react-native";
import { timer } from "@/hooks/useTimer";
import { useEffect, useState } from "react";

export default function HomeScreen() {
  let session = 0;
  let [time, setTime] = useState({ minutes: 25, seconds: 0 });
  let [onBreak, setOnbreak] = useState(false);
  let [sessionNumber, setsessionNumber] = useState(1);
  function study() {
    timer(0, setTime, "study", false, managesession, sessionNumber);
    timer(1500, setTime, "study", false, managesession, sessionNumber);
  }

  function breakTime() {
    if (sessionNumber == 4) {
      timer(1200, setTime, "break", false, managesession, sessionNumber);
      return;
    }
    timer(300, setTime, "break", false, managesession, sessionNumber);
  }
  function managesession() {
    if (sessionNumber != 4) {
      setsessionNumber(() => sessionNumber + 1);
    } else {
      setsessionNumber(1);
    }
  }
  function pomodoro() {
    setOnbreak(!onBreak);
    if (!onBreak) {
      study();
      return;
    }

    breakTime();
  }
  return (
    <View
      style={{
        padding: 40,
      }}
      className="flex-1 dark:bg-[#090909] dark:text-white  items-center  border-2 border-pink-500 justify-between bg-white"
    >
      <View className="flex-1 h-1/3 items-center text-white gap-2 border-2 border-red-500 w-full">
        <Text
          className="text-white w-full"
          style={{
            fontSize: 24,

            textAlign: "center",
          }}
        >
          {onBreak ? "Break" : "Focus"}
        </Text>
        <Text
          className="text-slate-400 w-full font-bold"
          style={{
            fontSize: 20,
            textAlign: "center",
          }}
        >
          Current Task
        </Text>
        <Text
          style={{
            textAlign: "center",
            fontSize: 20,
          }}
          className="font-bold  w-full text-white"
        >
          Rewiring the brain
        </Text>
      </View>
      <View>
        <Text className="text-xl font-bold text-blue-500">
          {time.minutes}:{time.seconds}
        </Text>

        <Text>{sessionNumber} of 4 session</Text>
      </View>
      <View className="">
        <Button
          title="Reset"
          onPress={() => {
            setOnbreak(false);
            timer(0, setTime, "study", true, managesession);
          }}
        />
        <Button title={onBreak ? "Break" : "Start"} onPress={pomodoro} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {},
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
