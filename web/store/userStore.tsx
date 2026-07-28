import { create } from 'zustand'
 
// 管理用户登录状态（token、是否登录）
export const useUserStore = create((set) => ({
  // 模拟token（真实项目存localStorage，这里结合zustand同步）
  token: localStorage.getItem('token') || '',
  isLogin: !!localStorage.getItem('token'),
  
  // 登录：存储token，更新登录状态
  login: (token: string) => {
    localStorage.setItem('token', token)
    set({ token, isLogin: true })
  },
  
  // 退出：清除token，重置登录状态
  logout: () => {
    localStorage.removeItem('token')
    set({ token: '', isLogin: false })
  },
}))