import React, { useState } from 'react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');

  const handleReset = () => {
    // Reset logic
  };

  return (
    <div className="forgot-password">
      <h1>Forgot Password</h1>
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button onClick={handleReset}>Reset Password</Button>
    </div>
  );
};

export default ForgotPassword;