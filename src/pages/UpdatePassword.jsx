import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetPassword } from '../services/operations/authAPI';
import { Link, useLocation } from 'react-router-dom';
import { AiFillEyeInvisible, AiFillEye } from 'react-icons/ai';


const UpdatePassword = () => {

    const dispatch = useDispatch();
    const location = useLocation();

    const [formData, setFormData] = useState({
        password:"",
        confirmPassword:""
    });

    const {loading} = useSelector((state) => state.auth);
    const [showPassowrd, setShowPassword] = useState(false);
    const [showConfirmPassowrd, setShowConfirmPassword] = useState(false);

    const { password, confirmPassword } = formData;

    const handleOnChange =(e)=> {
        setFormData((prevData)=>(
            {
                ...prevData,
                [e.target.name]: e.target.value,
            }
        ));
    }

    const handleOnSubmit = (e)=>{
        e.preventDefault();
        const token = location.pathname.split('/').at(-1);
        dispatch(resetPassword(password, confirmPassword, token));
    }


  return (
    <div>
      {
        loading ? 
        (
            <div>loading...</div>
        ):
        
        (
            <div className=' text-white'>
                <h1>Choose New Password</h1>
                <p>Almost done. Enter your new password and you are all set</p>

                <form onSubmit={handleOnSubmit}>
                    <label>
                        <p>New Password</p>
                        <input
                            required
                            name='password'
                            type={showPassowrd? "text" : "password"}
                            value={password}
                            onChange={handleOnChange}
                            placeholder='New password'
                            className=' text-black'
                        />
                        <span onClick={()=> setShowPassword((prev)=> !prev)}>
                            {
                                showPassowrd ? <AiFillEyeInvisible fontSize={24}/>:<AiFillEye fontSize={24}/>
                            }
                        </span>
                    </label>

                    <label>
                        <p>Confirm New Password*</p>
                        <input
                            required
                            name='confirmPassword'
                            type={showConfirmPassowrd? "text" : "password"}
                            value={confirmPassword}
                            onChange={handleOnChange}
                            placeholder='Confirm Password'
                            className=' text-black'
                        />
                        <span onClick={()=> setShowConfirmPassword((prev)=> !prev)}>
                            {
                                showConfirmPassowrd ? <AiFillEyeInvisible fontSize={24}/>:<AiFillEye fontSize={24}/>
                            }
                        </span>
                    </label>
                    <button type='submit'>
                        Reset Password
                    </button>
                </form>
                <div>
                    <Link to={'/login'}>
                        <p>Back to Login</p>
                    </Link>
                </div>
            </div>
        )
      }
    </div>
  )
}

export default UpdatePassword
