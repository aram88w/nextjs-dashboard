import type { NextAuthConfig } from 'next-auth';
 
export const authConfig = {
  // 로그인 페이지 설정
  pages: {
    signIn: '/login',
  },
  // 인증 콜백
  callbacks: {
    // NextAuth의 auth 함수
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }
      return true;
    },
  },
  // 로그인 수단 설정, signIn 함수 (각 로그인 방식마다 특정한 규칙이 있음. 구글 로그인, 깃허브, DB의 비번 등)
  providers: [], 
} satisfies NextAuthConfig;