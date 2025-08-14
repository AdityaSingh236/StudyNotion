import React from 'react';

const CourseCard = ({ cardData, currentCard, setCurrentCard }) => {
    const { heading, description, level, lessionNumber } = cardData;

    const isSelected = currentCard === heading;
    //const isBeginner = level === 'Beginner' && lessionNumber === 6;

    const handleClick = () => {
        if (isSelected) {
            setCurrentCard(null); 
        } else {
            setCurrentCard(heading); 
        }
    };

    return (
        <div className={`rounded-lg p-6 w-72 shadow-md cursor-pointer transition-all duration-200 
        ${isSelected ? 'bg-white shadow-lg' : 'bg-richblack-800'}`} onClick={handleClick}>
           
            <h3 className={`text-xl font-semibold ${isSelected ? 'text-richblack-800' : 'text-richblack-50'}`}>
                {heading}
            </h3>
            <p className="text-sm mt-2 text-pure-greys-500">
                {description}
            </p>

            <div className="flex justify-between items-center mt-28">
                <span className={`${isSelected ? 'text-blue-500' : 'text-pure-greys-500'} font-semibold text-sm `}>
                    {level}
                </span>
                <span className={`${isSelected ? 'text-blue-500' : 'text-pure-greys-500'} font-semibold text-sm `}>
                    {`${lessionNumber} lessons`}
                </span>
            </div>
        </div>
    );
}

export default CourseCard;
