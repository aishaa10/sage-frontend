
import { useEffect, useState } from 'react';
import { AuthContext } from './use-auth';
import { apiRequest } from '../services/api';

const saveTokens = (tokens) => {
  sessionStorage.setItem('sage_access_token', tokens.accessToken);
  sessionStorage.setItem('sage_refresh_token', tokens.refreshToken);
};

const clearTokens = () => {
  sessionStorage.removeItem('sage_access_token');
  sessionStorage.removeItem('sage_refresh_token');
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Get the student's complete profile
  const fetchProfile = async (token) => {
    const response = await apiRequest('/api/v1/profile/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.user;
  };

  // Refresh an expired access token
  const refreshAccessToken = async () => {
    const refreshToken = sessionStorage.getItem('sage_refresh_token');

    if (!refreshToken) {
      throw new Error('No refresh token available.');
    }

    const response = await apiRequest('/api/v1/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });

    saveTokens(response.tokens);
    setAccessToken(response.tokens.accessToken);

    return response.tokens.accessToken;
  };

  // Restore an existing session
  useEffect(() => {
    const restoreSession = async () => {
      try {
        let token = sessionStorage.getItem('sage_access_token');

        const savedRefreshToken = sessionStorage.getItem(
          'sage_refresh_token'
        );

        if (!token || !savedRefreshToken) {
          clearTokens();
          return;
        }

        try {
          const profile = await fetchProfile(token);
          setUser(profile);
          setAccessToken(token);
        } catch (err) {
          if (err.status !== 401) {
            throw err;
          }

          token = await refreshAccessToken();

          const profile = await fetchProfile(token);
          setUser(profile);
        }
      } catch (err) {
        console.error('Session restoration failed:', err);
        clearTokens();
        setUser(null);
        setAccessToken(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Log in
  const login = async (email, password) => {
    setError('');

    try {
      const response = await apiRequest('/api/v1/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      saveTokens(response.tokens);
      setAccessToken(response.tokens.accessToken);

      const profile = await fetchProfile(response.tokens.accessToken);

      setUser(profile);

      return profile;
    } catch (err) {
      clearTokens();
      setUser(null);
      setAccessToken(null);
      setError(err.message);
      throw err;
    }
  };

  // Sign up
  const signup = async (fullName, email, password) => {
    setError('');

    try {
      const response = await apiRequest('/api/v1/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          email,
          password,
          displayName: fullName,
        }),
      });

      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Resend email verification link
  const resendVerificationEmail = async (email) => {
    setError('');

    try {
      return await apiRequest('/api/v1/auth/verification/resend', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
        }),
      });
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Update the student's profile
  const updateProfile = async (profileData) => {
    setError('');

    try {
      const token = sessionStorage.getItem('sage_access_token');

      if (!token) {
        throw new Error('You are not logged in. Please sign in again.');
      }

      await apiRequest('/api/v1/profile/me', {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      });

      const updatedProfile = await fetchProfile(token);
      setUser(updatedProfile);

      return updatedProfile;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Change password
  const changePassword = async (currentPassword, newPassword) => {
    setError('');

    try {
      const token = sessionStorage.getItem('sage_access_token');

      if (!token) {
        throw new Error('You are not logged in. Please sign in again.');
      }

      return await apiRequest('/api/v1/auth/password/change', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Log out
  const logout = async () => {
    try {
      const token =
        accessToken || sessionStorage.getItem('sage_access_token');

      if (token) {
        await apiRequest('/api/v1/auth/logout', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (err) {
      console.error('Logout request failed:', err);
    } finally {
      clearTokens();
      setUser(null);
      setAccessToken(null);
      setError('');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: Boolean(user),
        isLoading,
        error,
        login,
        signup,
        resendVerificationEmail,
        updateProfile,
        changePassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}