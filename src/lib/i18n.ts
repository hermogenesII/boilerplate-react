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
 * - Spanish (es)
 * - French (fr)
 * - German (de)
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
  es: {
    translation: {
      common: {
        welcome: "Bienvenido",
        loading: "Cargando...",
        error: "Error",
        success: "Éxito",
        cancel: "Cancelar",
        confirm: "Confirmar",
        save: "Guardar",
        delete: "Eliminar",
        edit: "Editar",
        close: "Cerrar",
        back: "Atrás",
        next: "Siguiente",
        previous: "Anterior",
        submit: "Enviar",
        search: "Buscar",
      },
      auth: {
        signIn: "Iniciar Sesión",
        signUp: "Registrarse",
        signOut: "Cerrar Sesión",
        email: "Correo Electrónico",
        password: "Contraseña",
        confirmPassword: "Confirmar Contraseña",
        forgotPassword: "¿Olvidaste tu contraseña?",
        resetPassword: "Restablecer Contraseña",
        rememberMe: "Recordarme",
        createAccount: "Crear Cuenta",
        alreadyHaveAccount: "¿Ya tienes una cuenta?",
        dontHaveAccount: "¿No tienes una cuenta?",
        welcomeBack: "Bienvenido de nuevo",
        signInToContinue: "Inicia sesión en tu cuenta para continuar",
        createAccountTitle: "Crear una cuenta",
        enterInfo: "Ingresa tu información para comenzar",
      },
      nav: {
        home: "Inicio",
        dashboard: "Panel",
        profile: "Perfil",
        settings: "Configuración",
      },
      errors: {
        somethingWentWrong: "Algo salió mal",
        tryAgain: "Intentar de Nuevo",
        goHome: "Ir al Inicio",
        invalidCredentials: "Credenciales inválidas",
        emailRequired: "El correo electrónico es requerido",
        passwordRequired: "La contraseña es requerida",
        passwordTooShort: "La contraseña debe tener al menos 6 caracteres",
        passwordsDoNotMatch: "Las contraseñas no coinciden",
      },
    },
  },
  // TODO: Add more languages (fr, de, etc.) by creating translation files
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
    },
  })

export default i18n

