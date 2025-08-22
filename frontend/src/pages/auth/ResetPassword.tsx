import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import PasswordInput from '../../components/PasswordInput';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AuthLayout from '../../layout/AuthLayout';

const ResetPassword: React.FC = () => {
  const { t } = useTranslation();
  const { token } = useParams<{ token: string }>(); // Get token from URL

  // Define the Yup validation schema
  const schema = yup.object().shape({
    password: yup.string().min(6, t('validation_password_min_length')).required(t('validation_password_required')),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('password')], t('validation_passwords_match')) // Removed null
      .required(t('validation_passwords_match')),
  });

  const { handleSubmit, control } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Reset Password Data:', { ...data, token });
    // Handle reset password logic here (e.g., send new password to backend with token)
  };

  return (
    <AuthLayout>
      <div className="w-full">
        <h2 className="text-3xl font-bold text-gray-900">
          {t('reset_password_title')}
        </h2>
        <p className="mt-2 text-gray-600">
          {t('reset_password_description')}
        </p>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <PasswordInput
            name="password"
            control={control}
            label={t('new_password_label')}
            placeholder="****************"
            showPasswordStrength={true}
            className="mb-4"
          />
          <PasswordInput
            name="confirmPassword"
            control={control}
            label={t('confirm_password_label')}
            placeholder="****************"
            showPasswordStrength={false} // No need to show strength for confirm password
            className="mb-4"
          />

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-gray-300 hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              {t('reset_password_button')}
            </button>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default ResetPassword;