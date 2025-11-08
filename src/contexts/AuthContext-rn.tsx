import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase-rn';
import { profileService } from '@/services/api';
import type { Profile } from '@/types/database.types';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: AuthError | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let timeoutId: NodeJS.Timeout;

    // Get initial session with timeout
    const initializeAuth = async () => {
      try {
        console.log('🔐 AuthContext: Initializing auth...');
        
        // Set a timeout to prevent hanging
        timeoutId = setTimeout(() => {
          if (isMounted && loading) {
            console.warn('⚠️ Auth initialization timeout - proceeding without auth');
            setLoading(false);
          }
        }, 3000); // 3 second timeout

        const { data: { session }, error } = await supabase.auth.getSession();
        
        clearTimeout(timeoutId);
        
        if (error) {
          console.error('❌ Error getting session:', error);
          if (isMounted) setLoading(false);
          return;
        }

        if (!isMounted) return;

        console.log('✅ AuthContext: Session retrieved', session ? 'User logged in' : 'No user');
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          await loadProfile(session.user.id);
        } else {
          setLoading(false);
        }
      } catch (error) {
        console.error('❌ Error initializing auth:', error);
        clearTimeout(timeoutId);
        if (isMounted) setLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth changes
    let subscription: any;
    try {
      const { data } = supabase.auth.onAuthStateChange(
        async (_event, session) => {
          if (!isMounted) return;

          console.log('🔄 AuthContext: Auth state changed', _event);
          setSession(session);
          setUser(session?.user ?? null);
          
          if (session?.user) {
            await loadProfile(session.user.id);
          } else {
            setProfile(null);
            setLoading(false);
          }
        }
      );
      subscription = data.subscription;
    } catch (error) {
      console.error('❌ Error setting up auth listener:', error);
    }

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
      if (subscription) {
        try {
          subscription.unsubscribe();
        } catch (error) {
          console.error('Error unsubscribing:', error);
        }
      }
    };
  }, []);

  const loadProfile = async (userId: string) => {
    try {
      console.log('👤 AuthContext: Loading profile for user:', userId);
      const profileData = await profileService.getProfile(userId);
      setProfile(profileData);
      console.log('✅ AuthContext: Profile loaded');
      setLoading(false);
    } catch (error: any) {
      console.warn('⚠️  AuthContext: Profile load failed:', error?.message || error);
      // Profile might not exist yet (e.g., new user after email verification)
      if (error?.code === 'PGRST116') { // PGRST116 = no rows returned
        // Try to create profile from user metadata
        try {
          const { data: { user } } = await supabase.auth.getUser();
          if (user?.user_metadata?.full_name) {
            const newProfile = await profileService.createProfile({
              user_id: userId,
              full_name: user.user_metadata.full_name,
              phone_number: '',
            });
            setProfile(newProfile);
            console.log('✅ Profile created automatically for verified user');
          } else {
            // No metadata, profile will be created in setup page
            setProfile(null);
            console.log('ℹ️  No profile - user will complete setup');
          }
        } catch (createError) {
          console.error('Could not auto-create profile:', createError);
          setProfile(null);
        }
      } else {
        console.error('Profile error:', error);
        setProfile(null);
      }
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      // Store full name in user metadata so it's available after email verification
      const { error: signUpError, data } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
          // No emailRedirectTo in React Native
        },
      });

      if (signUpError) {
        return { error: signUpError };
      }

      // Don't create profile here - it will be created automatically by the database trigger
      // or we'll create it after email confirmation when user logs in

      return { error: null };
    } catch (error) {
      return { error: error as AuthError };
    }
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setProfile(null);
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) throw new Error('No user logged in');
    
    const updatedProfile = await profileService.updateProfile(user.id, updates);
    setProfile(updatedProfile);
  };

  const value: AuthContextType = {
    user,
    session,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
