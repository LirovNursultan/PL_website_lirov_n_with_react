import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => {
  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      display: 'flex',
      alignItems: 'center'
    }}>
      <LoginForm />
    </div>
  );
};

export default LoginPage;