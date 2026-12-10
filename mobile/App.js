// mobile/App.js
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import StudentsScreen from "./src/screens/StudentsScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <StudentsScreen />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}