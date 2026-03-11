import { StyleSheet, Text, TextInput, View } from "react-native";

interface CustomProps {
  onChange: (val: string) => void;
  input: string;
}

export const CustomTextInput = ({ input, onChange }: CustomProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput
        placeholder="Input your name"
        style={styles.inputBox}
        onChangeText={onChange}
        value={input}
      />
    </View>
  );
};

export const NIMInput = ({ input, onChange }: CustomProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>NIM</Text>
      <TextInput
        placeholder="Input your NIM/Student ID"
        style={styles.inputBox}
        onChangeText={onChange}
        keyboardType="numeric"
        value={input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    width: 200,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  inputBox: {
    borderColor: "black",
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
  },
});
