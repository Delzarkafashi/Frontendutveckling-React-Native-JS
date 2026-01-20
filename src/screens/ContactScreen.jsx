import { useMemo, useState } from "react";
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from "react-native";

import { isValidEmail } from "../functions/validators";
import { validateAll } from "../functions/kontaktFormHelpers";

import SubmitButton from "../components/ui/buttons/SubmitButton";
import ResetButton from "../components/ui/buttons/ResetButton";
import SubmitConfirmation from "../components/ui/SubmitConfirmation";


const TOPICS = [
  { value: "", label: "Välj ämne..." },
  { value: "support", label: "Support" },
  { value: "samarbete", label: "Samarbete" },
  { value: "annat", label: "Annat" }
];

export default function ContactScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({ name: false, email: false, message: false });
  const [status, setStatus] = useState("");

  const messageLen = useMemo(() => message.length, [message]);

  function clearStatus() {
    setStatus("");
  }

  function handleReset() {
    setName("");
    setEmail("");
    setTopic("");
    setMessage("");
    setErrors({ name: false, email: false, message: false });
  }

  function handleSubmit() {
    const result = validateAll({ name, email, message }, isValidEmail);
    setErrors(result.errors);

    if (!result.ok) {
      setStatus("Kontrollera fälten markerade i rött.");
      return;
    }

    const data = {
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toISOString()
    };

    console.log("Kontaktform data:", data);
    setStatus(`Tack ${data.name}! Vi hör av oss snart.`);

    setName("");
    setEmail("");
    setTopic("");
    setMessage("");
    setErrors({ name: false, email: false, message: false });

  }

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Kontakta oss</Text>
        <Text style={styles.intro}>Fyll i formuläret så återkommer vi.</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Namn</Text>
          <TextInput
            value={name}
            onChangeText={(v) => {
              setName(v);
              clearStatus();
            }}
            placeholder="Ditt namn"
            placeholderTextColor="#9aa3b2"
            style={[styles.inputName, errors.name && styles.invalid]}
          />
          {errors.name ? <Text style={styles.error}>Skriv minst 2 tecken.</Text> : null}
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>E-post</Text>
          <TextInput
            value={email}
            onChangeText={(v) => {
              setEmail(v);
              clearStatus();
            }}
            placeholder="namn@exempel.se"
            placeholderTextColor="#9aa3b2"
            keyboardType="email-address"
            autoCapitalize="none"
            style={[styles.inputEmail, errors.email && styles.invalid]}
          />
          {errors.email ? <Text style={styles.error}>Skriv en giltig e-postadress.</Text> : null}
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Ämne</Text>

          <View style={styles.topicWrap}>
            {TOPICS.filter((t) => t.value !== "").map((t) => {
              const active = topic === t.value;
              return (
                <Pressable
                  key={t.value}
                  onPress={() => {
                    setTopic(t.value);
                    clearStatus();
                  }}
                  style={[styles.topicBtn, active && styles.topicBtnActive]}
                >
                  <Text style={[styles.topicText, active && styles.topicTextActive]}>
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.help}>Välj vad ditt ärende gäller.</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Meddelande</Text>
          <TextInput
            value={message}
            onChangeText={(v) => {
              setMessage(v);
              clearStatus();
            }}
            placeholder="Skriv ditt meddelande..."
            placeholderTextColor="#9aa3b2"
            multiline
            style={[styles.textarea, errors.message && styles.invalid]}
          />
          {errors.message ? <Text style={styles.error}>Skriv minst 10 tecken.</Text> : null}
          <Text style={styles.help}>{messageLen} tecken</Text>
        </View>

        <View style={styles.actions}>
          <SubmitButton onPress={handleSubmit} />
          <ResetButton onPress={handleReset} />
        </View>

        <SubmitConfirmation message={status} />

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 40,
    alignItems: "center",
    backgroundColor: "#0b0c10"
  },
  card: {
    width: "100%",
    maxWidth: 720,
    backgroundColor: "#121623",
    borderWidth: 1,
    borderColor: "#22293a",
    borderRadius: 18,
    padding: 26
  },
  title: {
    color: "#e6e8ee",
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8
  },
  intro: {
    color: "#9aa3b2",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 18
  },
  row: {
    gap: 8,
    marginBottom: 14
  },
  label: {
    color: "#e6e8ee",
    fontSize: 14,
    fontWeight: "700"
  },
  inputName: {
    width: "80%",
    backgroundColor: "#101218",
    borderWidth: 1,
    borderColor: "#22293a",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    color: "#e6e8ee",
    minHeight: 38
  },
  inputEmail: {
    width: "80%",
    backgroundColor: "#101218",
    borderWidth: 1,
    borderColor: "#22293a",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    color: "#e6e8ee",
    minHeight: 38
  },
  textarea: {
    width: "90%",
    backgroundColor: "#101218",
    borderWidth: 1,
    borderColor: "#22293a",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    color: "#e6e8ee",
    minHeight: 170,
    textAlignVertical: "top"
  },
  invalid: {
  borderColor: "#ff4d4d"
  },
  error: {
    color: "#ff8b8b",
    fontSize: 13
  },
  help: {
    color: "#9aa3b2",
    fontSize: 14
  },
  topicWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  topicBtn: {
    borderWidth: 1,
    borderColor: "#22293a",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "#101218"
  },
  topicBtnActive: {
    borderColor: "#5a7cff"
  },
  topicText: {
    color: "#e6e8ee",
    fontWeight: "600"
  },
  topicTextActive: {
    color: "#5a7cff"
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 10
  },
  statusBox: {
    marginTop: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#22293a",
    backgroundColor: "#101218"
  },
  statusText: {
    color: "#e6e8ee"
  }
});
