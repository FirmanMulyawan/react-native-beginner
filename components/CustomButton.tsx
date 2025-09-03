// rnfe
import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface CustomButtonProps {
  onPress?: () => void;
  title?: string;
  textStyle?: string;
  containerStyle?: string;
}

const CustomButton = ({
  onPress,
  title,
  textStyle = "",
  containerStyle = "",
}: CustomButtonProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      className={` bg-white rounded-xl min-h-[62px] justify-center items-center ${containerStyle}`}
    >
      <Text className={`font-semibold text-lg ${textStyle}`}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
