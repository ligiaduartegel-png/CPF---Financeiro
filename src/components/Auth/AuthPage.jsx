import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showForgotPassword, setShowForgotPassword] = useState(false);

    const toggleForm = () => {
        setIsLogin(!isLogin);
        setShowForgotPassword(false);
    };

    const handleForgotPassword = () => {
        setShowForgotPassword(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl flex items-center justify-center gap-12">
                {/* Left side - Illustration/Info */}
                <div className="hidden lg:flex flex-col items-start justify-center flex-1">
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-blue-600 rounded-xl">
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </div>
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                                Dashboard Financeiro
                            </h1>
                        </div>
                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                            Gerencie suas finanças de forma inteligente e organizada
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                    Controle Total
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Acompanhe todas as suas receitas e despesas em um só lugar
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                    Relatórios Detalhados
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Visualize gráficos e análises para tomar melhores decisões
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                    Seguro e Privado
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Seus dados são protegidos e sincronizados na nuvem
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right side - Auth Form */}
                <div className="flex-1 flex items-center justify-center">
                    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
                        {isLogin ? (
                            <LoginForm
                                onToggleForm={toggleForm}
                                onForgotPassword={handleForgotPassword}
                            />
                        ) : (
                            <SignUpForm onToggleForm={toggleForm} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
