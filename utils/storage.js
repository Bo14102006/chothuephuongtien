export const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getFromStorage = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};

export const removeFromStorage = (key) => {
  localStorage.removeItem(key);
};

export const saveUser = (user) => {
  saveToStorage('user', user);
  if (user.token) {
    localStorage.setItem('auth_token', user.token);
  }
};

export const getUser = () => getFromStorage('user');

export const removeUser = () => {
  removeFromStorage('user');
  localStorage.removeItem('auth_token');
};