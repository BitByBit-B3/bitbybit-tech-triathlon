import React from 'react';
import { renderHook, act, waitFor } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '../AuthContext';
import * as authService from '../../services/authService';

// Mock the auth service
jest.mock('../../services/authService');

const mockedAuthService = authService as jest.Mocked<typeof authService>;

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('useAuth hook', () => {
    it('should throw error when used outside AuthProvider', () => {
      // Suppress console.error for this test
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      expect(() => {
        renderHook(() => useAuth());
      }).toThrow('useAuth must be used within an AuthProvider');

      consoleSpy.mockRestore();
    });

    it('should provide auth context when used within AuthProvider', () => {
      mockedAuthService.onAuthStateChange.mockImplementation((callback) => {
        callback(null);
        return jest.fn();
      });

      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <AuthProvider>{children}</AuthProvider>
      );

      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current).toHaveProperty('user');
      expect(result.current).toHaveProperty('userData');
      expect(result.current).toHaveProperty('loading');
      expect(result.current).toHaveProperty('signOut');
      expect(result.current).toHaveProperty('refreshUserData');
    });
  });

  describe('AuthProvider', () => {
    it('should initialize with loading state', () => {
      mockedAuthService.onAuthStateChange.mockImplementation(() => jest.fn());

      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <AuthProvider>{children}</AuthProvider>
      );

      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.loading).toBe(true);
      expect(result.current.user).toBeNull();
      expect(result.current.userData).toBeNull();
    });

    it('should set user when auth state changes to authenticated', async () => {
      const mockUser = { uid: 'test-uid' } as any;
      const mockUserData = {
        id: 'test-uid',
        email: 'test@example.com',
        displayName: 'Test User'
      };

      mockedAuthService.onAuthStateChange.mockImplementation((callback) => {
        callback(mockUser);
        return jest.fn();
      });

      mockedAuthService.getUserProfile.mockResolvedValue({
        success: true,
        user: mockUserData,
      });

      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <AuthProvider>{children}</AuthProvider>
      );

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.user).toEqual(mockUser);
      expect(result.current.userData).toEqual(mockUserData);
    });

    it('should clear user when auth state changes to unauthenticated', async () => {
      mockedAuthService.onAuthStateChange.mockImplementation((callback) => {
        callback(null);
        return jest.fn();
      });

      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <AuthProvider>{children}</AuthProvider>
      );

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.user).toBeNull();
      expect(result.current.userData).toBeNull();
    });

    it('should handle sign out correctly', async () => {
      const mockUser = { uid: 'test-uid' } as any;

      mockedAuthService.onAuthStateChange.mockImplementation((callback) => {
        callback(mockUser);
        return jest.fn();
      });

      mockedAuthService.getUserProfile.mockResolvedValue({
        success: true,
        user: { id: 'test-uid', email: 'test@example.com' },
      });

      mockedAuthService.signOutUser.mockResolvedValue();

      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <AuthProvider>{children}</AuthProvider>
      );

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      await act(async () => {
        await result.current.signOut();
      });

      expect(mockedAuthService.signOutUser).toHaveBeenCalled();
      expect(result.current.user).toBeNull();
      expect(result.current.userData).toBeNull();
    });

    it('should refresh user data when refreshUserData is called', async () => {
      const mockUser = { uid: 'test-uid' } as any;
      const initialUserData = {
        id: 'test-uid',
        email: 'test@example.com',
        displayName: 'Test User'
      };
      const updatedUserData = {
        id: 'test-uid',
        email: 'test@example.com',
        displayName: 'Updated User'
      };

      mockedAuthService.onAuthStateChange.mockImplementation((callback) => {
        callback(mockUser);
        return jest.fn();
      });

      mockedAuthService.getUserProfile
        .mockResolvedValueOnce({
          success: true,
          user: initialUserData,
        })
        .mockResolvedValueOnce({
          success: true,
          user: updatedUserData,
        });

      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <AuthProvider>{children}</AuthProvider>
      );

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.userData).toEqual(initialUserData);

      await act(async () => {
        await result.current.refreshUserData();
      });

      expect(result.current.userData).toEqual(updatedUserData);
    });

    it('should handle getUserProfile failure gracefully', async () => {
      const mockUser = { uid: 'test-uid' } as any;

      mockedAuthService.onAuthStateChange.mockImplementation((callback) => {
        callback(mockUser);
        return jest.fn();
      });

      mockedAuthService.getUserProfile.mockResolvedValue({
        success: false,
        error: 'Failed to fetch user profile',
      });

      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <AuthProvider>{children}</AuthProvider>
      );

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.user).toEqual(mockUser);
      expect(result.current.userData).toBeNull();
    });
  });
});
