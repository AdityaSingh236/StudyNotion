import React from 'react';
import ContactUsForm from '../../contactUs/ContactUsForm';

const ContactFormSection = ({ showHeader = true }) => {
  return (
    <div className='mx-auto'>
      {showHeader && (
        <>
          <h1 className="text-center text-4xl font-semibold">
            Get in Touch
          </h1>
          <p className="text-center text-richblack-300 mt-3">
          We'd love to hear from you! Please fill out the form below and
           we'll get back to you as soon as possible.
          </p>
        </>
      )}
      <div className="mt-12 mx-auto">
        <ContactUsForm />
      </div>
    </div>
  );
}

export default ContactFormSection;
