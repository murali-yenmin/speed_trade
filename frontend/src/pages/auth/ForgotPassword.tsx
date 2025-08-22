import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Input from '../../components/Input';
import { useTranslation } from 'react-i18next';
import AuthLayout from '../../layout/AuthLayout';
import { Link } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const { t } = useTranslation();

  // Define the Yup validation schema
  const schema = yup.object().shape({
    email: yup.string().email(t('validation_email_invalid')).required(t('validation_email_required')),
  });

  const { handleSubmit, control } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Forgot Password Data:', data);
    // Handle forgot password logic here (e.g., send reset email)
  };

  return (
    <AuthLayout>
      <div className="w-full">
        <h2 className="text-3xl font-bold text-gray-900">
          {t('forgot_password_title')}
        </h2>
        <p className="mt-2 text-gray-600">
          {t('forgot_password_description')}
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

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-gray-300 hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              {t('send_reset_link_button')}
            </button>
          </div>
        </form>
        <div className="mt-4 text-sm text-center">
          <Link to="/login" className="font-medium text-gray-600 hover:text-gray-500">
            {t('back_to_login')}
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;