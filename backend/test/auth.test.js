import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { UserRepository } from '../src/repositories/user.repository.js';
import bcrypt from 'bcryptjs';

describe('Endpoints de Autenticación (POST /api/auth)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.JWT_SECRET = 'test_secret_key';
  });

  describe('POST /api/auth/register', () => {
    //Prueba de correo y password no valido, debe devolver error Peticion incorrecta(400)
    it('debe devolver 400 si el email es inválido o la contraseña es débil', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'correo-no-valido',
          password: '123',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('errors');
    });
    
    //Prueba darse de alta como usuario, correo y password valido
    it('debe registrar un usuario correctamente y devolver 201', async () => {
      vi.spyOn(UserRepository, 'findByEmail').mockResolvedValue(null);
      vi.spyOn(bcrypt, 'hash').mockResolvedValue('hashed_password_123');
      vi.spyOn(UserRepository, 'createUser').mockResolvedValue({
        id: '123e4567-e89b-12d3-a456-426614174000',
        email: 'nuevo@usuario.com',
        role: 'user',
        status: 'active',
      });

      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'nuevo@usuario.com',
          password: 'Password123!',
        });

      expect(response.status).toBe(201);
      expect(response.body.message).toBe('Usuario registrado con éxito');
      expect(response.body.user).toHaveProperty('email', 'nuevo@usuario.com');
    });
  });

  describe('POST /api/auth/login', () => {
    it('debe devolver 401 si las credenciales son incorrectas', async () => {
      vi.spyOn(UserRepository, 'findByEmail').mockResolvedValue(null);

      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'inexistente@usuario.com',
          password: 'Password123!',
        });

      expect(response.status).toBe(401);
      expect(response.body.message).toBe('Credenciales inválidas');
    });

    it('debe devolver 200 y el token JWT con credenciales correctas', async () => {
      vi.spyOn(UserRepository, 'findByEmail').mockResolvedValue({
        id: '123e4567-e89b-12d3-a456-426614174000',
        email: 'admin@usuario.com',
        password: 'hashed_password_valida',
      });
      vi.spyOn(bcrypt, 'compare').mockResolvedValue(true);

      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'admin@usuario.com',
          password: 'Password123!',
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body.user).toHaveProperty('email', 'admin@usuario.com');
    });
  });
});