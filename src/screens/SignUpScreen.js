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
export default function SignUpScreen({ navigation }) {
  const dispatch = useDispatch();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSignUp = () => {
    const result = validateAuthForm({
      fullName,
      email,
      password,
      confirmPassword,
      isSignUp: true,
    });
    setErrors(result.errors);

    if (result.isValid) {
      dispatch(
        loginUser({
          fullName: fullName.trim(),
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
          <Text style={styles.title}>Sign Up</Text>

          <AuthInput
            label="Full Name:"
            placeholder="Enter full name"
            value={fullName}
            onChangeText={setFullName}
            error={errors.fullName}
          />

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

          <AuthInput
            label="Confirm Password:"
            placeholder="Confirm password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
            error={errors.confirmPassword}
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

          <TouchableOpacity style={styles.submitBtn} onPress={handleSignUp}>
            <Text style={styles.submitText}>SIGN UP</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.switchRow}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.switchText}>
              Already have an account?{" "}
              <Text style={styles.linkText}>Sign in</Text>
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
    marginBottom: 20,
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