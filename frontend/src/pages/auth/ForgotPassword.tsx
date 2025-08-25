import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Input from '../../components/Input';
import { useTranslation } from 'react-i18next';
import AuthLayout from '../../layout/AuthLayout';
import { Link } from 'react-router-dom';
import PrimaryButton from '../../components/PrimaryButton';
import { ReactComponent as CheckIcon } from '../../assets/svg/CheckIcon.svg';

const ForgotPassword: React.FC = () => {
  const { t } = useTranslation();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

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
    setShowSuccessMessage(true);
  };

  return (
    <AuthLayout>
      <div className="w-full">
        <h2 className="text-3xl font-bold text-gray-900">
          {t('reset_password_title')}
        </h2>
        <p className="mt-2 text-gray-600">
          {t('reset_password_subtitle')}
        </p>
        {showSuccessMessage ? (
          <div className="mt-8 p-4 bg-light-green border border-secondary-green text-primary-green rounded-md flex items-center">
            <CheckIcon className="h-6 w-6 mr-2 text-secondary-green" />
            <p className="whitespace-pre-line">{t('reset_password_success')}</p>
          </div>
        ) : (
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

            <div>
              <PrimaryButton type="submit">
                {t('reset_password_button')}
              </PrimaryButton>
            </div>
          </form>
        )}
        <div className="mt-4 text-sm text-center">
          <span className="text-gray-600">{t('password_recovered')} </span>
          <Link to="/login" className="font-medium text-primary-blue hover:text-secondary-blue">
            {t('sign_in_button')}
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;