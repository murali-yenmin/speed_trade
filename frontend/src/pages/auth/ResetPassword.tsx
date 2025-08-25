import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTranslation } from 'react-i18next';
import AuthLayout from '../../layout/AuthLayout';
import PrimaryButton from '../../components/PrimaryButton';
import PasswordInput from '../../components/PasswordInput';
import PasswordStrength from '../../components/PasswordStrength';
import { Link } from 'react-router-dom';

const ResetPassword: React.FC = () => {
  const { t } = useTranslation();

  const schema = yup.object().shape({
    password: yup.string().min(8, t('validation_password_min_length')).required(t('validation_password_required')),
    confirmPassword: yup.string().oneOf([yup.ref('password')], t('validation_password_mismatch')).required(t('validation_confirm_password_required')),
  });

  const { handleSubmit, control, watch } = useForm({
    resolver: yupResolver(schema),
  });

  const password = watch('password');

  const onSubmit = (data: any) => {
    console.log('Reset Password Data:', data);
    // Handle reset password logic here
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
            placeholder={t('new_password_placeholder')}
            required
          />
          <PasswordStrength password={password} />
          <PasswordInput
            name="confirmPassword"
            control={control}
            label={t('confirm_password_label')}
            placeholder={t('confirm_password_placeholder')}
            required
          />

          <div>
            <PrimaryButton type="submit">
              {t('reset_password_button')}
            </PrimaryButton>
          </div>
        </form>
        <div className="mt-4 text-sm text-center">
          <span className="text-gray-600">{t('back_to_login')} </span>
          <Link to="/login" className="font-medium text-primary-blue hover:text-secondary-blue">
            {t('sign_in_button')}
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ResetPassword;
