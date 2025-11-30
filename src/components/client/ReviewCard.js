import React from 'react';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import Rating from '../common/Rating';

const ReviewCard = ({ review }) => {
  return (
    <Card>
      <Avatar src={review.userAvatar} alt={review.userName} />
      <h4>{review.userName}</h4>
      <Rating value={review.rating} />
      <p>{review.comment}</p>
    </Card>
  );
};

export default ReviewCard;