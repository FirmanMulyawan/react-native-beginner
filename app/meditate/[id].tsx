import AppGradient from "@/components/AppGradient";
import CustomButton from "@/components/CustomButton";
import MEDITATION_IMAGES from "@/constants/meditation-images";
import { AUDIO_FILES, MEDITATION_DATA } from "@/constants/MeditationData";
import { TimerContext } from "@/context/TimerContext";
import { AntDesign } from "@expo/vector-icons";
// import { Audio } from "expo-av";
import { useAudioPlayer } from "expo-audio";
import { router, useLocalSearchParams } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import { ImageBackground, Pressable, Text, View } from "react-native";

const Meditate = () => {
  const { id } = useLocalSearchParams();
  const { duration: secondsRemaining, setDuration } = useContext(TimerContext);

  // const [secondsRemaining, setSecondsRemaining] = useState(10);
  const [isMeditating, setIsMeditating] = useState(false);
  // const [audioSound, setAudioSound] = useState<Audio.Sound>();
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  // Gunakan useAudioPlayer dari expo-audio
  const audioSource = AUDIO_FILES[MEDITATION_DATA[Number(id) - 1].audio];
  const player = useAudioPlayer(audioSource);

  useEffect(() => {
    // let timerId: NodeJS.Timeout;
    let timerId: number;

    // exit
    if (secondsRemaining === 0) {
      setIsMeditating(false);
      return;
    }

    if (isMeditating) {
      timerId = setTimeout(() => {
        setDuration(secondsRemaining - 1);
      }, 1000);
    }

    return () => {
      clearTimeout(timerId);
    };
  }, [secondsRemaining, isMeditating, setDuration]);

  // useEffect(() => {
  //   // const cleanup = async () => {
  //   //   await player.pause();
  //   // };

  //   // return () => {
  //   //   cleanup();
  //   // };

  //   return () => {
  //     player.pause();
  //   };
  // }, [player]);

  useEffect(() => {
    return () => {
      setDuration(10);
    };
  }, [setDuration]);

  const toggleMeditationSessionStatus = async () => {
    if (secondsRemaining === 0) {
      setDuration(10);
    }

    setIsMeditating(!isMeditating);
    await toggleSound();
  };

  const toggleSound = async () => {
    // const sound = audioSound ? audioSound : await initializeSound();

    // const status = await sound.getStatusAsync();

    // if (status?.isLoaded && !isPlayingAudio) {
    //   await sound.playAsync();
    //   setIsPlayingAudio(true);
    // } else {
    //   await sound.stopAsync();
    //   setIsPlayingAudio(false);
    // }

    if (isPlayingAudio) {
      await player.pause();
      setIsPlayingAudio(false);
    } else {
      await player.play();
      setIsPlayingAudio(true);
    }
  };

  // const initializeSound = async () => {
  //   const audioFileName = MEDITATION_DATA[Number(id) - 1].audio;
  //   const { sound } = await Audio.Sound.createAsync(AUDIO_FILES[audioFileName]);
  //   setAudioSound(sound);
  //   return sound;
  // };

  const handleAdjustDuration = () => {
    if (isMeditating) toggleMeditationSessionStatus();

    router.push("/(modal)/adjust-meditation-duration");
  };

  // format the time left to ensure two digits are displayed
  const formattedTimeMinutes = String(
    Math.floor(secondsRemaining / 60)
  ).padStart(2, "0");

  const formattedTimeSeconds = String(secondsRemaining % 60).padStart(2, "0");
  return (
    <View className="flex-1">
      <ImageBackground
        source={MEDITATION_IMAGES[Number(id) - 1]}
        resizeMode="cover"
        className="flex-1"
      >
        <AppGradient colors={["transparent", "#000000CC"]}>
          <Pressable
            onPress={() => router.back()}
            className="absolute top-16 left-6 z-10"
          >
            <AntDesign name="leftcircleo" size={50} color="white" />
          </Pressable>
          <View className="flex-1 justify-center">
            <View className="mx-auto bg-neutral-200 rounded-full w-44 h-44 items-center justify-center">
              <Text className="text-4xl text-blue-800 font-rmono">
                {formattedTimeMinutes}:{formattedTimeSeconds}
              </Text>
            </View>
          </View>

          <View className="mb-5">
            <CustomButton
              title="Ajust Duration"
              onPress={() => handleAdjustDuration()}
            />
            <CustomButton
              title={isMeditating ? "Stop" : "Start Meditation"}
              onPress={() => toggleMeditationSessionStatus()}
              containerStyle="mt-4"
            />
          </View>
        </AppGradient>
      </ImageBackground>
    </View>
  );
};

export default Meditate;
