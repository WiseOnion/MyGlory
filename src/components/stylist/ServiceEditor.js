import React from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import Input from '../common/Input';

const ServiceEditor = ({ service, onSave }) => {
  return (
    <Card>
      <h3>Edit Service</h3>
      <Input label="Service Name" defaultValue={service.name} />
      <Input label="Price" defaultValue={service.price} />
      <Button onClick={onSave}>Save</Button>
    </Card>
  );
};

export default ServiceEditor;