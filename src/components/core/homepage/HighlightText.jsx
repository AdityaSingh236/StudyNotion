import React from 'react';

const HighlightText = ({ text }) => {
  const gradientStyle = {
    backgroundImage: 'linear-gradient(to right, #4F6D7A, #C33764)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent',
    fontWeight: 'bold'
  };

  return (
    <span style={gradientStyle}>
      {" "}{text}
    </span>
  );
};

export default HighlightText;
