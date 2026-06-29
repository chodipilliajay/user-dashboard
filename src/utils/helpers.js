import { DEPARTMENTS } from './constants';

export const mapApiUser = (user) => {
  const nameParts = user.name.split(' ');
  return {
    id: user.id,
    firstName: nameParts[0] || '',
    lastName: nameParts.slice(1).join(' ') || '',
    email: user.email,
    department: DEPARTMENTS[user.id % DEPARTMENTS.length],
  };
};

export const generateId = () => Date.now() + Math.floor(Math.random() * 1000);
