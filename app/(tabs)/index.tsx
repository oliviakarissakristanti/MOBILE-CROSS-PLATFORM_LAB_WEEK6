import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CustomTextInput, NIMInput } from "../input";

export default function Index() {
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");

  const handleChangeMyName = (value: string) => {
    setName(value);
  };

  const handleChangeMyNIM = (value: string) => {
    setNim(value);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Form</Text>

      <Text style={styles.previewText}>
        {name} - {nim}
      </Text>

      <CustomTextInput input={name} onChange={handleChangeMyName} />

      <NIMInput input={nim} onChange={handleChangeMyNIM} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    gap: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  previewText: {
    fontSize: 16,
    marginBottom: 20,
    color: "blue",
  },
});
