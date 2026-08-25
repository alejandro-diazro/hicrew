import '../register/register.scss';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import {login} from "../../api/api";
import {useTranslation} from "react-i18next";

export function Login() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        // Clear error when user starts typing
        if (error) setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);
        
        try {
            const response = await login(formData);
            console.log('Success:', response.data);
            localStorage.setItem('token', response.data.token);
            window.location.href = '/central';
        } catch (error) {
            const errorMessage = error.response?.data?.error || t('login-error-default');
            console.error(t('login-error-prefix'), errorMessage);
            setError(`${t('login-error-prefix')} ${errorMessage}`);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container-register">
            <div className="div-img">
                <img src="resources/background-banner.png" alt={t('login-image-alt')} />
            </div>
            <div className="div-form">
                <h1>{t('login-title')}</h1>
                <h3>{t('login-subtitle')}</h3>
                <form onSubmit={handleSubmit} className="register-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="email">{t('login-email-label')}</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder={t('login-email-placeholder')}
                            />
                        </div>

                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="password">{t('login-password-label')}</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength="8"
                                placeholder={t('login-password-placeholder')}
                            />
                        </div>

                    </div>
                    <Link to="/forgot-password">{t('login-forgot-password')}</Link>
                    {error && (
                        <div className="error-message" style={{
                            backgroundColor: '#fee',
                            color: '#c00',
                            padding: '0.75rem',
                            borderRadius: '4px',
                            marginBottom: '1rem',
                            border: '1px solid #fcc',
                            textAlign: 'center',
                            fontSize: '0.875rem'
                        }}>
                            {error}
                        </div>
                    )}
                    <button type="submit" className="btn secondary" disabled={isSubmitting}>
                        {isSubmitting ? t('login-button-loading') || 'Loading...' : t('login-button')}
                    </button>
                </form>
                <p>
                    <Link to="/register">{t('login-signup-prompt')}</Link>
                </p>
            </div>
        </div>
    );
}