// Navigation type definitions for the React Native app

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
  Setup: undefined;
  Dashboard: undefined;
  Map: undefined;
  Contacts: undefined;
  ContactsNew: undefined;
  ContactsEdit: { index: string } | { contact: any };
  Incidents: undefined;
  IncidentDetail: { id: string };
  Settings: undefined;
  Silent: undefined;
  Help: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Map: undefined;
  Incidents: undefined;
  Contacts: undefined;
  Settings: undefined;
};

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
