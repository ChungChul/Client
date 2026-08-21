import { useEffect, useRef } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { useSocialLogin } from '@/features/auth/hooks/useSocialLogin';

// 카카오 인가 코드 리다이렉트가 돌아오는 콜백 화면 (웹 전용)
export default function KakaoCallbackScreen() {
  const { code } = useLocalSearchParams<{ code?: string }>();
  const { handleKakaoCallback } = useSocialLogin();
  const hasHandledRef = useRef(false);

  useEffect(() => {
    if (!code || hasHandledRef.current) return;
    hasHandledRef.current = true;
    void handleKakaoCallback(code);
  }, [code, handleKakaoCallback]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}
