import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { getPasswordResetToken } from '../services/operations/authAPI';

const ForgotPassword = () => {
    const [emailSent, setEmailSent] = useState(false);
    const [email, setemail] = useState("");
    const {loding} = useSelector ((state) => state.auth);
    const dispatch = useDispatch();
   
    const handleOnSubmit=(e)=> {
        e.preventDefault();
        dispatch(getPasswordResetToken(email, setEmailSent));
        
    }
  
  
    return (
    <div className=' text-white'>
      {
        loding ? (
            <div> Loding ...</div>
        ):
        (
            <div>
                <h1>
                    {
                        !emailSent ? "Reset your Password" : "Check your Email"
                    }
                </h1>

                <p>
                    {
                        !emailSent ? 
                        "Have no fear. We'll enail you instruction to rest your password.If you dont have access to your email we can try account recovery" 
                        : `We have sent the reset email ${email}`
                    }
                </p>

                <form onSubmit={handleOnSubmit}>
                    {
                        !emailSent && (
                            <label>
                                <p>Email Address*</p>
                                <input
                                    required
                                    type='email'
                                    value={email}
                                    onChange={(e)=> setemail (e.target.value)}
                                    placeholder='Enter your Email Address'
                                    className=' text-black '
                                />
                            </label>
                        )
                    }

                    <button type='submit'>
                        {
                            !emailSent ? "Reset Password" : "Resend Email"
                        }
                    </button>
                </form>

                <div>
                    <Link to={"/login"}>
                        <p>Back to login</p>
                    </Link>
                </div>
            </div>
        )
      }
    </div>
  )
}

export default ForgotPassword
