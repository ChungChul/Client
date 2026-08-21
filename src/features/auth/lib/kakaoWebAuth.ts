// 웹 환경에서는 네이티브 카카오 SDK를 쓸 수 없어 REST API 키 기반의
// 인가 코드(Authorization Code) 리다이렉트 플로우로 로그인을 처리한다.

const KAKAO_AUTHORIZE_URL = 'https://kauth.kakao.com/oauth/authorize';
const KAKAO_TOKEN_URL = 'https://kauth.kakao.com/oauth/token';

export const KAKAO_CALLBACK_PATH = '/kakao-callback';

const getRestApiKey = (): string => {
  const restApiKey = process.env.EXPO_PUBLIC_KAKAO_REST_API_KEY;
  if (!restApiKey) {
    throw new Error('EXPO_PUBLIC_KAKAO_REST_API_KEY 환경변수가 설정되지 않았습니다.');
  }
  return restApiKey;
};

const getRedirectUri = (): string => `${window.location.origin}${KAKAO_CALLBACK_PATH}`;

// 카카오 인가 코드 요청 페이지로 이동한다. (성공 시 KAKAO_CALLBACK_PATH로 리다이렉트됨)
export const redirectToKakaoLogin = (): void => {
  const params = new URLSearchParams({
    client_id: getRestApiKey(),
    redirect_uri: getRedirectUri(),
    response_type: 'code',
  });
  window.location.href = `${KAKAO_AUTHORIZE_URL}?${params.toString()}`;
};

// 콜백 페이지에서 받은 인가 코드를 access token으로 교환한다.
export const exchangeKakaoCodeForToken = async (code: string): Promise<string> => {
  const params = new URLSearchParams({
    grant_type: 'authorization_code',
    client_id: getRestApiKey(),
    redirect_uri: getRedirectUri(),
    code,
  });

  const response = await fetch(KAKAO_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  if (!response.ok) {
    throw new Error('카카오 access token 발급에 실패했습니다.');
  }

  const data = (await response.json()) as { access_token: string };
  return data.access_token;
};
