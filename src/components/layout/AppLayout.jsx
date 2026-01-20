import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { useState } from "react";
import { colors } from "../../theme/colors";
import Header from "./Header";
import Footer from "./Footer";

import HomeScreen from "../../screens/HomeScreen";
import ProductsScreen from "../../screens/ProductsScreen";
import ContactScreen from "../../screens/ContactScreen";

export default function AppLayout() {
  const [screen, setScreen] = useState("home");

  function renderScreen() {
    if (screen === "products") return <ProductsScreen />;
    if (screen === "contact") return <ContactScreen />;
    return <HomeScreen />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.page}>
        <Header current={screen} onNavigate={setScreen} />

        <View style={styles.main}>
          {renderScreen()}
        </View>

        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  page: {
    flexGrow: 1,
  },

  main: {
    minHeight: 700,
    backgroundColor: colors.surface,
    padding: 16,
  },
});
