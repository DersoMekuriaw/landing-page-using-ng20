import { Component } from '@angular/core';

interface PricingPlan {
  name: string;
  price: number;
  period: string;
  description: string;
  popular?: boolean;
  featured?: boolean;
  buttonColor: 'gray' | 'blue' | 'white';
  textColor: string;
  bgColor: string;
  borderColor: string;
  features: { text: string; icon: 'check' | 'fries'; iconColor: string }[];
}
@Component({
  selector: 'app-pricings',
  templateUrl: './pricings.html',
})
export class AppPricings {
  plans: PricingPlan[] = [
    {
      name: 'Free',
      price: 0,
      period: 'month',
      description: 'Perfect for getting started',
      buttonColor: 'gray',
      textColor: 'text-gray-900',
      bgColor: 'bg-white',
      borderColor: 'border-gray-200',
      features: [
        { text: '10 GB storage', icon: 'check', iconColor: 'text-green-500' },
        { text: '50 GB bandwidth', icon: 'check', iconColor: 'text-green-500' },
        { text: 'HDD storage type', icon: 'check', iconColor: 'text-green-500' },
        { text: 'Basic file sharing', icon: 'check', iconColor: 'text-green-500' },
        { text: 'File requests (limited)', icon: 'check', iconColor: 'text-green-500' },
        { text: 'Access across devices', icon: 'check', iconColor: 'text-green-500' },
      ],
    },
    {
      name: 'Pre',
      price: 1000,
      period: 'month',
      description: 'For individuals & freelancers',
      buttonColor: 'blue',
      textColor: 'text-gray-900',
      bgColor: 'bg-white',
      borderColor: 'border-gray-200',
      features: [
        { text: '1 TB storage', icon: 'fries', iconColor: 'text-blue-500' },
        { text: '1 TB bandwidth', icon: 'fries', iconColor: 'text-blue-500' },
        { text: 'HDD storage type', icon: 'fries', iconColor: 'text-blue-500' },
        { text: 'Unlimited file sharing', icon: 'fries', iconColor: 'text-blue-500' },
        { text: 'File requests (limited)', icon: 'fries', iconColor: 'text-blue-500' },
        { text: 'Access across devices', icon: 'fries', iconColor: 'text-blue-500' },
      ],
    },
    {
      name: 'Business',
      price: 5000,
      period: 'month',
      description: 'For teams & small companies',
      popular: true,
      buttonColor: 'blue',
      textColor: 'text-gray-900',
      bgColor: 'bg-white',
      borderColor: 'border-2 border-blue-500',
      features: [
        { text: '5 TB storage', icon: 'check', iconColor: 'text-green-500' },
        { text: '50 GB bandwidth', icon: 'check', iconColor: 'text-green-500' },
        { text: 'HDD storage type', icon: 'check', iconColor: 'text-green-500' },
        { text: 'Basic file sharing', icon: 'check', iconColor: 'text-green-500' },
        { text: 'File requests (limited)', icon: 'check', iconColor: 'text-green-500' },
        { text: 'Access across devices', icon: 'check', iconColor: 'text-green-500' },
      ],
    },
    {
      name: 'Enterprise',
      price: 20000,
      period: 'month',
      description: 'For large organizations',
      buttonColor: 'white',
      textColor: 'text-white',
      bgColor: 'bg-gradient-to-br from-gray-900 to-gray-800',
      borderColor: 'border-gray-700',
      features: [
        { text: '20 TB secure storage', icon: 'check', iconColor: 'text-green-400' },
        { text: '50 GB bandwidth', icon: 'check', iconColor: 'text-green-400' },
        { text: 'HDD storage type', icon: 'check', iconColor: 'text-green-400' },
        { text: 'Basic file sharing', icon: 'check', iconColor: 'text-green-400' },
        { text: 'File requests (limited)', icon: 'check', iconColor: 'text-green-400' },
        { text: 'Access across devices', icon: 'check', iconColor: 'text-green-400' },
      ],
    },
  ];

  getButtonClasses(buttonColor: 'gray' | 'blue' | 'white'): string {
    const baseClasses =
      'w-full font-semibold py-3 px-6 rounded-lg transition-colors duration-200 mb-8';

    const colorClasses = {
      gray: 'bg-gray-100 hover:bg-gray-200 text-gray-800',
      blue: 'bg-blue-500 hover:bg-blue-600 text-white',
      white: 'bg-white hover:bg-gray-100 text-gray-900',
    };

    return `${baseClasses} ${colorClasses[buttonColor]}`;
  }

  getIcon(icon: 'check' | 'fries'): string {
    return icon === 'fries' ? '✓' : '';
  }

  trackByPlan(index: number, plan: PricingPlan): string {
    return plan.name;
  }

  trackByFeature(
    index: number,
    feature: { text: string; icon: 'check' | 'fries'; iconColor: string }
  ): string {
    return feature.text;
  }

  selectPlan(plan: PricingPlan): void {
    console.log('Selected plan:', plan.name);
    // Add your plan selection logic here
    // For example:
    // this.router.navigate(['/signup'], { queryParams: { plan: plan.name } });
    // or
    // this.paymentService.initiatePayment(plan);
  }
}
