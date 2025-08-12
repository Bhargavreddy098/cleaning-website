// Banking.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from 'antd';

const Banking = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve the selected plan from localStorage
    const planData = localStorage.getItem('selectedPlan');
    if (planData) {
      setSelectedPlan(JSON.parse(planData));
    } else {
      // If no plan is selected, redirect back to pricing page
      navigate('/pricing');
    }
  }, [navigate]);

  const handlePayment = (paymentMethod) => {
    // Handle payment logic based on the selected payment method
    console.log(`Processing payment for ${selectedPlan.name} plan using ${paymentMethod}`);
    // Add your payment processing logic here
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Card className="mb-8">
          <h1 className="text-2xl font-bold mb-4">Complete Your Payment</h1>
          
          {selectedPlan && (
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <h2 className="text-xl font-semibold mb-2">Selected Plan: {selectedPlan.name}</h2>
              <p className="text-lg">Price: ₹{selectedPlan.price}/{selectedPlan.period}</p>
              <p className="text-gray-600">Billing Cycle: {selectedPlan.billingCycle}</p>
            </div>
          )}
          
          <h3 className="text-lg font-semibold mb-4">Select Payment Method</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Button 
              size="large" 
              className="h-16 flex flex-col items-center justify-center"
              onClick={() => handlePayment('Credit Card')}
            >
              Credit/Debit Card
            </Button>
            <Button 
              size="large" 
              className="h-16 flex flex-col items-center justify-center"
              onClick={() => handlePayment('Bank Transfer')}
            >
              Bank Transfer
            </Button>
            <Button 
              size="large" 
              className="h-16 flex flex-col items-center justify-center"
              onClick={() => handlePayment('UPI')}
            >
              UPI
            </Button>
            <Button 
              size="large" 
              className="h-16 flex flex-col items-center justify-center"
              onClick={() => handlePayment('Digital Wallet')}
            >
              Digital Wallet
            </Button>
          </div>
          
          <Button 
            type="default" 
            onClick={() => navigate('/price')}
            className="mt-4"
          >
            Back to Pricing
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default Banking;