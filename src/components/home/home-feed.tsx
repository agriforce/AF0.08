import React from 'react';
import FollowingPage from './following';
import ForYouPage from './for-you';
import Profile from './profile';

// ============================================================================
// HOME FEED COMPONENT - SEO ENHANCED
// ============================================================================
// Added semantic HTML and SEO-friendly structure while preserving functionality
// ============================================================================

const HomeFeed = () => {
  return (
    <div className="flex flex-col flex-1">
      {/* 
        Header section with semantic markup
        Changed from div to header element for better SEO
      */}
      <header
        className="flex flex-col border-b border-zinc-700 sticky inset-x-0 pt-2 top-0 z-30 w-full transition-all backdrop-blur-xl md:translate-y-0"
      >
        {/* Using h2 instead of span for semantic hierarchy (h1 is in page.tsx) */}
        <h2 className="flex px-4 font-bold text-2xl py-4">Home</h2>
      </header>

      {/* 
        Main content section with semantic markup
        Changed from div to main element
      */}
      <main className="pt-10 flex flex-1 h-screen">
        {/* <ForYouPage /> */}
        <Profile />
      </main>
    </div>
  );
};

export default HomeFeed;


// import React from 'react';

// import FollowingPage from './following';
// import ForYouPage from './for-you';
// import Profile from './profile';

// const HomeFeed = () => {
//   // const framer = useTabs(hookProps);

//   return (
//     <div className="flex flex-col flex-1">
//       <div
//         className={`flex flex-col border-b border-zinc-700 sticky inset-x-0 pt-2 top-0 z-30 w-full transition-all backdrop-blur-xl  md:translate-y-0`}
//       >
//         <span className=" flex px-4 font-bold text-2xl py-4">Home</span>
//       </div>

//       <div className="pt-10 flex  flex-1 h-screen">
//         {/* <ForYouPage /> */}
//         <Profile />
//       </div>
//     </div>
//   );
// };

// export default HomeFeed;
