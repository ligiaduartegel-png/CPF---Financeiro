import React from 'react';
import { formatCurrency } from '../../utils/calculations';
import { CreditCard as CardIcon } from 'lucide-react';

const CreditCard = ({ card }) => {
    const percentageUsed = (card.current_bill / card.limit_amount) * 100;
    const available = card.limit_amount - card.current_bill;

    return (
        <div className="relative h-48 rounded-2xl p-6 text-white overflow-hidden shadow-xl transition-transform hover:scale-[1.02] duration-300"
            style={{ background: `linear-gradient(135deg, ${card.color || '#8b5cf6'} 0%, #1e1b4b 100%)` }}>

            {/* Background Pattern */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 rounded-full bg-black/20 blur-2xl"></div>

            <div className="relative h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-sm font-medium opacity-80">{card.name}</p>
                        <div className="mt-1 flex items-center gap-2">
                            <div className="w-8 h-5 rounded bg-yellow-500/80"></div>
                            <CardIcon className="w-6 h-6 opacity-50" />
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs opacity-60">Fatura Atual</p>
                        <p className="text-lg font-bold">{formatCurrency(card.current_bill)}</p>
                    </div>
                </div>

                <div className="space-y-3">
                    <div>
                        <div className="flex justify-between text-xs opacity-70 mb-1">
                            <span>Limite Utilizado ({percentageUsed.toFixed(0)}%)</span>
                            <span>Disponível: {formatCurrency(available)}</span>
                        </div>
                        <div className="w-full h-1.5 bg-black/20 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-white/90 rounded-full transition-all duration-500"
                                style={{ width: `${Math.min(percentageUsed, 100)}%` }}
                            ></div>
                        </div>
                    </div>

                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-xs opacity-60">Vencimento</p>
                            <p className="font-medium">Dia {card.due_day}</p>
                        </div>
                        <div>
                            <p className="text-xs opacity-60">Fechamento</p>
                            <p className="font-medium">Dia {card.closing_day}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreditCard;
