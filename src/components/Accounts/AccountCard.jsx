import React from 'react';
import Card from '../ui/Card';
import { formatCurrency } from '../../utils/calculations';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

const AccountCard = ({ account }) => {
    const getIcon = () => {
        switch (account.type) {
            case 'checking': return <Wallet className="w-6 h-6" />;
            case 'savings': return <TrendingUp className="w-6 h-6" />;
            case 'investment': return <TrendingUp className="w-6 h-6" />;
            default: return <Wallet className="w-6 h-6" />;
        }
    };

    return (
        <Card className="relative overflow-hidden" gradient>
            <div className="absolute top-0 right-0 p-4 opacity-10">
                {getIcon()}
            </div>
            <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                    {getIcon()}
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-lg bg-white/10 text-white/80 uppercase tracking-wider">
                    {account.type === 'checking' ? 'Corrente' :
                        account.type === 'savings' ? 'Poupança' :
                            account.type === 'investment' ? 'Investimento' : 'Dinheiro'}
                </span>
            </div>
            <div>
                <p className="text-sm text-gray-300 font-medium mb-1">{account.name}</p>
                <h3 className="text-2xl font-bold text-white">{formatCurrency(account.balance)}</h3>
            </div>
        </Card>
    );
};

export default AccountCard;
