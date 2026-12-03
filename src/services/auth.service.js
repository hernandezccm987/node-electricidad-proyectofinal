import jwt from 'jsonwebtoken';

export const loginService = (email, password) => {
  if (email === 'admin@electricidad.com' && password === 'electro2026') {
    const token = jwt.sign(
      { email, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    return token;
  }
  return null;
};