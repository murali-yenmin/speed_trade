import React, { useState } from 'react'; // Import useState
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Input from '../../components/Input';
import PasswordInput from '../../components/PasswordInput';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AuthLayout from '../../layout/AuthLayout';
import ErrorMessage from '../../components/ErrorMessage'; // Import ErrorMessage

const Login: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState<string | null>(null); // State for general login error

  // Define the Yup validation schema
  const schema = yup.object().shape({
    email: yup.string().email(t('validation_email_invalid')).required(t('validation_email_required')),
    password: yup.string().min(6, t('validation_password_min_length')).required(t('validation_password_required')),
  });

  const { handleSubmit, control } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: 'yenmin@gmail.com',
      password: 'Yenmin@123',
    },
  });

  const onSubmit = (data: any) => {
    setLoginError(null); // Clear previous errors
    console.log('Login Data:', data);
    // Static login check
    if (data.email === 'yenmin@gmail.com' && data.password === 'Yenmin@123') {
      console.log('Login successful!');
      // Redirect to a private route, e.g., /dashboard
      navigate('/dashboard');
    } else {
      console.log('Login failed: Invalid credentials');
      setLoginError('Invalid credentials. Please try again.'); // Set error message
    }
  };

  return (
    <AuthLayout>
      <div className="w-full">
        <h2 className="text-3xl font-bold text-gray-900">
          {t('login_title')}
        </h2>
        <p className="mt-2 text-gray-600">
          Please login to continue to your account.
        </p>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <Input
            name="email"
            control={control}
            label={t('email_label')}
            type="email"
            placeholder="Johndoe@gmail.com"
            className="mb-4"
          />
          <PasswordInput
            name="password"
            control={control}
            label={t('password_label')}
            placeholder="****************"
            showPasswordStrength={false}
            className="mb-4"
          />

          <div className="flex items-center justify-end">
            <div className="text-sm">
              <Link to="/forgot-password" className="font-medium text-gray-600 hover:text-gray-500">
                {t('forgot_password_link')}
              </Link>
            </div>
          </div>

          {loginError && <ErrorMessage errors={[loginError]} className="mt-4" />} {/* Display general error */}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-gray-300 hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              {t('sign_in_button')}
            </button>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;