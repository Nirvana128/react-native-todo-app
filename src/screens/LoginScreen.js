import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch } from "react-redux";
import AuthInput from "../components/AuthInput";
import { COLORS } from "../constants/theme";
import { loginUser } from "../store/authSlice";
import { validateAuthForm } from "../utils/validation";

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    const result = validateAuthForm({ email, password, isSignUp: false });
    setErrors(result.errors);

    if (result.isValid) {
      const displayName = email.split("@")[0];
      dispatch(
        loginUser({
          fullName: displayName,
          email: email.trim(),
        })
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Login</Text>

          <AuthInput
            label="Email:"
            placeholder="Enter email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <AuthInput
            label="Password:"
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            error={errors.password}
          />

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? "checkbox" : "square-outline"}
              size={20}
              color={COLORS.authButton}
            />
            <Text style={styles.checkboxLabel}>Show Password</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.submitBtn} onPress={handleLogin}>
            <Text style={styles.submitText}>SIGN IN</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.switchRow}
            onPress={() => navigation.navigate("SignUp")}
          >
            <Text style={styles.switchText}>
              Don't have an account?{" "}
              <Text style={styles.linkText}>Sign up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.authBg,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 22,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    color: COLORS.textDark,
    textAlign: "center",
    marginBottom: 22,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  checkboxLabel: {
    marginLeft: 8,
    fontSize: 13,
    color: COLORS.textGray,
  },
  submitBtn: {
    backgroundColor: COLORS.authButton,
    height: 46,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.8,
  },
  switchRow: {
    marginTop: 18,
    alignItems: "center",
  },
  switchText: {
    fontSize: 13,
    color: COLORS.textGray,
  },
  linkText: {
    color: COLORS.authButton,
    fontWeight: "700",
  },
});