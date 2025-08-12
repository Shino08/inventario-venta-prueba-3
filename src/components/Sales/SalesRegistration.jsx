import { useState } from 'react';
import {StepIndicator} from './StepIndicator';
import {ProductSelection} from './ProductSelection';
import {CustomerDetails} from './CustomerDetails';
import {OrderSummary} from './OrderSummary';
import {PaymentMethod} from './PaymentMethod';

export const SalesRegistration = ({ onSaleComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [cart, setCart] = useState([]);
  const [customerData, setCustomerData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    tipo: 'regular'
  });
  const [orderData, setOrderData] = useState({});

  const steps = [
    { number: 1, label: 'Productos' },
    { number: 2, label: 'Detalles' },
    { number: 3, label: 'Resumen' },
    { number: 4, label: 'Pago' }
  ];

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaleComplete = (saleData) => {
    onSaleComplete(saleData);
    // Reset form
    setCurrentStep(1);
    setCart([]);
    setCustomerData({ nombre: '', telefono: '', email: '', tipo: 'regular' });
    setOrderData({});
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <ProductSelection
            cart={cart}
            setCart={setCart}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <CustomerDetails
            customerData={customerData}
            setCustomerData={setCustomerData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 3:
        return (
          <OrderSummary
            cart={cart}
            customerData={customerData}
            orderData={orderData}
            setOrderData={setOrderData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 4:
        return (
          <PaymentMethod
            orderData={orderData}
            cart={cart}
            customerData={customerData}
            onPrev={prevStep}
            onComplete={handleSaleComplete}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <StepIndicator steps={steps} currentStep={currentStep} />
      {renderStepContent()}
    </div>
  );
};