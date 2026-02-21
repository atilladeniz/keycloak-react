export type Locale = "de" | "en";

export const defaultLocale: Locale = "de";

export const locales: Locale[] = ["de", "en"];

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const messages: Record<Locale, Record<string, string>> = {
  de: {
    "app.title": "Keycloak React App",
    "app.description": "Next.js App mit Keycloak-Authentifizierung",
    "home.title": "Keycloak React Demo",
    "home.subtitle": "Sichere Authentifizierung mit Next.js und Better-auth",
    "home.signInHint": "Melde dich mit deinem Keycloak-Konto an",
    "home.toDashboard": "Direkt zum Dashboard →",
    "home.features": "Features:",
    "home.feature1": "Keycloak & Auth.js Integration",
    "home.feature2": "PostgreSQL Datenbank",
    "home.feature3": "Terraform Infrastructure as Code",
    "home.feature4": "Docker Compose Setup",
    "home.feature5": "TypeScript & Next.js 15.4",
    "login.title": "Anmelden",
    "login.subtitle": "Melde dich mit deinem Keycloak-Konto an",
    "login.button": "Mit Keycloak anmelden",
    "dashboard.title": "Dashboard",
    "dashboard.welcome": "Willkommen im Dashboard!",
    "dashboard.signedIn": "Du bist erfolgreich angemeldet.",
    "dashboard.sessionDetails": "Session Details",
    "userInfo.loading": "Lade...",
    "userInfo.notSignedIn": "Nicht angemeldet",
    "userInfo.title": "Benutzerinformationen",
    "userInfo.name": "Name:",
    "userInfo.notGiven": "Nicht angegeben",
    "userInfo.email": "E-Mail:",
    "userInfo.id": "ID:",
    "auth.logout": "Abmelden",
    "auth.loggingOut": "Abmelden...",
    "auth.userFallback": "User",
    "notFound.title": "Seite nicht gefunden",
    "notFound.toHome": "Zur Startseite",
  },
  en: {
    "app.title": "Keycloak React App",
    "app.description": "Next.js app with Keycloak authentication",
    "home.title": "Keycloak React Demo",
    "home.subtitle": "Secure authentication with Next.js and Auth.js",
    "home.signInHint": "Sign in with your Keycloak account",
    "home.toDashboard": "Go to Dashboard →",
    "home.features": "Features:",
    "home.feature1": "Keycloak & Auth.js Integration",
    "home.feature2": "PostgreSQL Database",
    "home.feature3": "Terraform Infrastructure as Code",
    "home.feature4": "Docker Compose Setup",
    "home.feature5": "TypeScript & Next.js 15",
    "login.title": "Sign in",
    "login.subtitle": "Sign in with your Keycloak account",
    "login.button": "Sign in with Keycloak",
    "dashboard.title": "Dashboard",
    "dashboard.welcome": "Welcome to the Dashboard!",
    "dashboard.signedIn": "You are successfully signed in.",
    "dashboard.sessionDetails": "Session Details",
    "userInfo.loading": "Loading...",
    "userInfo.notSignedIn": "Not signed in",
    "userInfo.title": "User information",
    "userInfo.name": "Name:",
    "userInfo.notGiven": "Not provided",
    "userInfo.email": "Email:",
    "userInfo.id": "ID:",
    "auth.logout": "Sign out",
    "auth.loggingOut": "Signing out...",
    "auth.userFallback": "User",
    "notFound.title": "Page not found",
    "notFound.toHome": "Back to home",
  },
};

export function t(locale: Locale, key: string): string {
  return messages[locale]?.[key] ?? messages[defaultLocale]?.[key] ?? key;
}
