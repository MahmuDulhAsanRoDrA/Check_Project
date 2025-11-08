import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface ButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  onPress,
  children,
  variant = 'default',
  size = 'default',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        styles[`variant_${variant}`],
        styles[`size_${size}`],
        (disabled || loading) && styles.disabled,
        style,
      ]}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'default' ? '#fff' : '#000'} />
      ) : (
        <Text
          style={[
            styles.text,
            styles[`text_${variant}`],
            styles[`text_size_${size}`],
            textStyle,
          ]}
        >
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  variant_default: {
    backgroundColor: '#0EA5E9', // primary color
  },
  variant_destructive: {
    backgroundColor: '#EF4444',
  },
  variant_outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  variant_secondary: {
    backgroundColor: '#F3F4F6',
  },
  variant_ghost: {
    backgroundColor: 'transparent',
  },
  variant_link: {
    backgroundColor: 'transparent',
  },
  size_default: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  size_sm: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  size_lg: {
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  size_icon: {
    width: 40,
    height: 40,
    padding: 0,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: '600',
    fontSize: 14,
  },
  text_default: {
    color: '#FFFFFF',
  },
  text_destructive: {
    color: '#FFFFFF',
  },
  text_outline: {
    color: '#000000',
  },
  text_secondary: {
    color: '#000000',
  },
  text_ghost: {
    color: '#000000',
  },
  text_link: {
    color: '#0EA5E9',
    textDecorationLine: 'underline',
  },
  text_size_default: {
    fontSize: 14,
  },
  text_size_sm: {
    fontSize: 12,
  },
  text_size_lg: {
    fontSize: 16,
  },
  text_size_icon: {
    fontSize: 14,
  },
});
