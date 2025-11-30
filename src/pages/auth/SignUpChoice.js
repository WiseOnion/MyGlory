import React from 'react';
import Button from '../../components/common/Button';

const SignUpChoice = () => {
  return (
    <div className="signup-choice">
      <h1>Sign Up As</h1>
      <Button>Client</Button>
      <Button>Stylist</Button>
    </div>
  );
};

export default SignUpChoice;