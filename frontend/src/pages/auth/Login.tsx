import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Input from '../../components/Input';
import PasswordInput from '../../components/PasswordInput';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ErrorMessage from '../../components/ErrorMessage';
import AuthLayout from '../../layout/AuthLayout';
import PrimaryButton from '../../components/PrimaryButton';
import CustomCheckbox from '../../components/CustomCheckbox';

const Login: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState<string | null>(null);

  const schema = yup.object().shape({
    email: yup.string().email(t('validation_email_invalid')).required(t('validation_email_required')),
    password: yup.string().min(6, t('validation_password_min_length')).required(t('validation_password_required')),
    rememberMe: yup.boolean(),
  });

  const { handleSubmit, control, setValue } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  React.useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setValue('email', rememberedEmail);
      setValue('rememberMe', true);
    }
  }, [setValue]);

  const onSubmit = (data: any) => {
    setLoginError(null);
    if (data.email === 'johndoe@gmail.com' && data.password === 'password') {
      if (data.rememberMe) {
        localStorage.setItem('rememberedEmail', data.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      navigate('/dashboard');
    } else {
      setLoginError('Invalid credentials. Please try again.');
    }
  };

  return (
    <AuthLayout>
      <div className="w-full">
        <h2 className="text-3xl font-bold text-gray-900">Sign in</h2>
        <p className="mt-2 text-gray-600">Please login to continue to your account.</p>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <Input
            name="email"
            control={control}
            label={t('email_label')}
            type="email"
            placeholder="Johndoe@gmail.com"
            className="mb-4"
            required
          />
          <PasswordInput
            name="password"
            control={control}
            label={t('password_label')}
            placeholder="****************" 
            className="mb-4"
            required
          />
          <div className="flex items-center justify-end">
            {/* <Controller
              name="rememberMe"
              control={control}
              render={({ field }) => (
                <CustomCheckbox
                  id="remember-me"
                  label="Remember me"
                  checked={field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                />
              )}
            /> */}
            <div className="text-sm">
              <Link to="/forgot-password" className="font-medium text-gray-600 hover:text-gray-900">
                {t('forgot_password_link')}
              </Link>
            </div>
          </div>
          {loginError && <ErrorMessage errors={[loginError]} className="mt-4" />}
          <div>
            <PrimaryButton type="submit">
              Get Started
            </PrimaryButton>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;