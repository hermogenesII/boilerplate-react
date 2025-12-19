import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

/**
 * i18n Configuration
 * 
 * Sets up internationalization (i18n) for the application.
 * Supports multiple languages with automatic language detection.
 * 
 * Languages supported:
 * - English (en) - Default
 * - Korean (ko)
 * 
 * TODO: Add more languages (es, fr, de, etc.)
 * 
 * To add more languages:
 * 1. Add translation files in src/locales/[lang]/translation.json
 * 2. Import and add to resources below
 * 3. Update the supported languages list
 */

// Translation resources
// TODO: Create translation files in src/locales/[lang]/translation.json
const resources = {
  en: {
    translation: {
      // Common
      common: {
        welcome: "Welcome",
        loading: "Loading...",
        error: "Error",
        success: "Success",
        cancel: "Cancel",
        confirm: "Confirm",
        save: "Save",
        delete: "Delete",
        edit: "Edit",
        close: "Close",
        back: "Back",
        next: "Next",
        previous: "Previous",
        submit: "Submit",
        search: "Search",
      },
      // Authentication
      auth: {
        signIn: "Sign In",
        signUp: "Sign Up",
        signOut: "Sign Out",
        email: "Email",
        password: "Password",
        confirmPassword: "Confirm Password",
        forgotPassword: "Forgot Password?",
        resetPassword: "Reset Password",
        rememberMe: "Remember me",
        createAccount: "Create Account",
        alreadyHaveAccount: "Already have an account?",
        dontHaveAccount: "Don't have an account?",
        welcomeBack: "Welcome back",
        signInToContinue: "Sign in to your account to continue",
        createAccountTitle: "Create an account",
        enterInfo: "Enter your information to get started",
      },
      // Navigation
      nav: {
        home: "Home",
        dashboard: "Dashboard",
        profile: "Profile",
        settings: "Settings",
      },
      // Errors
      errors: {
        somethingWentWrong: "Something went wrong",
        tryAgain: "Try Again",
        goHome: "Go Home",
        invalidCredentials: "Invalid credentials",
        emailRequired: "Email is required",
        passwordRequired: "Password is required",
        passwordTooShort: "Password must be at least 6 characters",
        passwordsDoNotMatch: "Passwords do not match",
      },
    },
  },
  ko: {
    translation: {
      common: {
        welcome: "환영합니다",
        loading: "로딩 중...",
        error: "오류",
        success: "성공",
        cancel: "취소",
        confirm: "확인",
        save: "저장",
        delete: "삭제",
        edit: "편집",
        close: "닫기",
        back: "뒤로",
        next: "다음",
        previous: "이전",
        submit: "제출",
        search: "검색",
      },
      auth: {
        signIn: "로그인",
        signUp: "회원가입",
        signOut: "로그아웃",
        email: "이메일",
        password: "비밀번호",
        confirmPassword: "비밀번호 확인",
        forgotPassword: "비밀번호를 잊으셨나요?",
        resetPassword: "비밀번호 재설정",
        rememberMe: "로그인 상태 유지",
        createAccount: "계정 만들기",
        alreadyHaveAccount: "이미 계정이 있으신가요?",
        dontHaveAccount: "계정이 없으신가요?",
        welcomeBack: "다시 오신 것을 환영합니다",
        signInToContinue: "계속하려면 계정에 로그인하세요",
        createAccountTitle: "계정 만들기",
        enterInfo: "시작하려면 정보를 입력하세요",
      },
      nav: {
        home: "홈",
        dashboard: "대시보드",
        profile: "프로필",
        settings: "설정",
      },
      errors: {
        somethingWentWrong: "문제가 발생했습니다",
        tryAgain: "다시 시도",
        goHome: "홈으로 이동",
        invalidCredentials: "잘못된 자격 증명",
        emailRequired: "이메일이 필요합니다",
        passwordRequired: "비밀번호가 필요합니다",
        passwordTooShort: "비밀번호는 최소 6자 이상이어야 합니다",
        passwordsDoNotMatch: "비밀번호가 일치하지 않습니다",
      },
    },
  },
  // TODO: Add more languages (es, fr, de, etc.) by creating translation files
}

i18n
  .use(LanguageDetector) // Detects user language
  .use(initReactI18next) // Passes i18n down to react-i18next
  .init({
    resources,
    fallbackLng: "en", // Default language
    debug: import.meta.env.DEV, // Enable debug in development

    interpolation: {
      escapeValue: false, // React already escapes values
    },

    detection: {
      // Order of language detection
      order: ["localStorage", "navigator", "htmlTag"],
      // Cache user language preference
      caches: ["localStorage"],
      // Look for language in localStorage key
      lookupLocalStorage: "i18nextLng",
    },
    // Supported languages
    supportedLngs: ["en", "ko"],
    // Non-explicit language fallback
    nonExplicitSupportedLngs: true,
  })

export default i18n

