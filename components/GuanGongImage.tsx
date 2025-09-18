import React from 'react';

const GuanGongImage: React.FC = () => {
  return (
    <div className="my-6 flex justify-center">
      <div className="relative bg-black/50 p-3 rounded-lg shadow-2xl border-2 border-amber-400/50">
        <img
          src="https://i.meee.com.tw/8EKAQlM.png"
          alt="關聖帝君"
          className="rounded-md object-cover w-60 h-80 md:w-72 md:h-96"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-md"></div>
        <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center text-amber-100 text-lg font-semibold" style={{textShadow: '1px 1px 3px #000'}}>
          關聖帝君聖像
        </p>
      </div>
    </div>
  );
};

export default GuanGongImage;