
import React from 'react';
import type { Service } from '../types';

interface ServiceCardProps {
  service: Service;
}

const PcSvgIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const LaptopSvgIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6H6a6 6 0 006 6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.75H3" />
    </svg>
);


const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 flex flex-col transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-cyan-500/30">
        <div className="flex-shrink-0">
            <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">{service.category}</span>
                {service.type === 'pc' 
                    ? <PcSvgIcon className="w-8 h-8 text-gray-400" />
                    : <LaptopSvgIcon className="w-8 h-8 text-gray-400" />
                }
            </div>
            <h3 className="text-2xl font-bold text-white mt-4">{service.title}</h3>
            <p className="text-gray-300 mt-2 min-h-[60px]">{service.description}</p>
        </div>
        <div className="mt-auto pt-4">
            <p className="text-4xl font-extrabold text-white">
                {formatPrice(service.price)}
            </p>
        </div>
    </div>
  );
};

export default ServiceCard;
