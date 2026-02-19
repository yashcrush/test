import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

const AuthPage = ({ mode }) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState(mode === 'register' ? { name: '', username: '', email: '', password: '', profileImage: '' } : { email: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    const endpoint = mode === 'register' ? '/auth/register' : '/auth/login';
    const { data } = await axiosClient.post(endpoint, form);
    login(data);
    navigate('/');
  };

  return (
    <section className="card auth-card">
      <h1>{mode === 'register' ? 'Register' : 'Login'}</h1>
      <form className="form" onSubmit={submit}>
        {Object.keys(form).map((key) => (
          <input
            key={key}
            type={key === 'password' ? 'password' : 'text'}
            placeholder={key}
            value={form[key]}
            onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
            required={key !== 'profileImage'}
          />
        ))}
        <button type="submit">{mode === 'register' ? 'Create Account' : 'Sign In'}</button>
      </form>
    </section>
  );
};

export default AuthPage;
