import RegisterForm from '../components/auth/RegisterForm';

const RegisterPage = () => {
  return (
    <div style={{
      minHeight: 'calc(100vh - 200px)',
      display: 'flex',
      alignItems: 'center'
    }}>
      <RegisterForm />
    </div>
  );
};

export default RegisterPage;