import { Image } from "expo-image";
import { Platform, StyleSheet } from "react-native";

import { Collapsible } from "@/components/Collapsible";
import { ExternalLink } from "@/components/ExternalLink";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { postDetails } from "@/hooks/useHacker";
import { useEffect, useState } from "react";
import { View, Text } from "react-native";

export default function TabTwoScreen() {
  let [stories, setStories] = useState<any[]>();
  useEffect(() => {
    postDetails((stories: any) => setStories(stories));
  }, []);
  return (
    <View>
      <Text>yandhi</Text>
      {stories?.map((post) => (
        <View className="bg-white">
          <Text>{post.title}</Text>
          <Text>{post.url}</Text>
          <Text>{post.score}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
