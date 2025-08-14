import React from 'react';
import { IoMdChatbubbles } from "react-icons/io";
import { RiGlobalFill } from "react-icons/ri";
import { IoMdCall } from "react-icons/io";
import ContactFormSection from '../components/core/AboutPage/ContactFormSection';
import ReviewSlider from '../components/common/ReviewSlider';
import Footer from '../components/common/Footer';


const ContactUs = () => {
  return (
    <div className=' flex flex-col mx-auto w-11/12 max-w-maxContent'>
        <div className=' mx-auto mt-20 flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-white lg:flex-row'>
            {/*left part*/}
            <div className='flex flex-col bg-richblack-800 w-[450px] h-[390px] p-8 gap-14'>
                    <div className=' flex flex-row gap-3'>
                        <div className=' mt-1'>
                            <IoMdChatbubbles style={{color:"gray", placeSelf:'top-2px'}}/>
                        </div>

                        <div>
                            <h2 className=' text-white font-bold '> Chat on us</h2>
                            <p className=' text-pure-greys-400 text-sm'>Our friendly team is here to help.</p>
                            <p className=' text-pure-greys-400 text-sm'>@mail address</p>
                        </div>
                    </div>

                    <div className=' flex flex-row gap-3'>
                        <div className=' mt-1'>
                            <RiGlobalFill style={{color:"gray", placeSelf:'top-2px'}}/>
                        </div>

                        <div>
                            <h2 className=' text-white font-bold '> Visit us</h2>
                            <p className=' text-pure-greys-400 text-sm'>Our friendly team is here to help.</p>
                            <p className=' text-pure-greys-400 text-sm'>@mail address</p>
                        </div>
                    </div>

                    <div className=' flex flex-row gap-3'>
                        <div className=' mt-1'>
                            <IoMdCall style={{color:"gray", placeSelf:'top-2px'}}/>
                        </div>

                        <div>
                            <h2 className=' text-white font-bold '> Call us</h2>
                            <p className=' text-pure-greys-400 text-sm'>Our friendly team is here to help.</p>
                            <p className=' text-pure-greys-400 text-sm'>@mail address</p>
                        </div>
                    </div>
            </div>

            {/* right part */}
            <div className=' border border-richblack-600 text-richblack-300 rounded-xl p-7 lg:p-14 flex gap-3 flex-col'>
                
                <h1 className='text-4xl leading-10 font-semibold text-richblack-5'>
                    Got a Idea? We’ve got the skills. Let’s team up
                </h1>
                
                <p>
                    Tall us more about yourself and what you’re got in mind.
                </p>
                
                <ContactFormSection showHeader={false}/>
            </div>
        </div>

        <ReviewSlider/>
        <Footer/>
    </div>
  );
}

export default ContactUs;
