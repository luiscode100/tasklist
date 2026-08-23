import { AuthService } from '../services/auth.service.js';

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const newUser = await AuthService.register({ email, password });

    return res.status(201).json({
      message: 'Usuario registrado con éxito',
      user: newUser
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await AuthService.login({ email, password });

    return res.status(200).json({
      message: 'Login exitoso',
      ...result
    });
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};