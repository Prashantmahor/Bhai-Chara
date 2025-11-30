// import { useState, useContext } from 'react';
// import Header from './components/Header.jsx';
// import Footer from './components/Footer.jsx';
// import SideBar from './components/SideBar.jsx';
// import Create from './components/Create.jsx';
// import PostList from './components/PostList.jsx';
// import Trending from './components/Trending.jsx';
// import Notifications from './components/Noifications.jsx';
// import Settings from './components/Settings.jsx';
// import Profile from './components/Profile.jsx';
// import Search from './components/Search.jsx';
// import PostListProvider, { PostList as PostListContext } from './store/post-list-store.jsx';
// import './App.css';

// function AppContent({ selectedTab, setSelectedTab }) {
//   const { addInitialPosts } = useContext(PostListContext);
//   const [dataFetched, setDataFetched] = useState(false);
//   if (!dataFetched) {
//       fetch('https://dummyjson.com/posts')
//         .then(res => res.json())
//         .then(data => {
//           addInitialPosts(data.posts);
          
//         });
//         setDataFetched(true);
//     }
//     const handleGetPostsClick = () => {
//       if (!dataFetched) {
//         fetch('https://dummyjson.com/posts')
//           .then(res => res.json())
//           .then(data => {
//             addInitialPosts(data.posts);
//             setDataFetched(true);
//           });
//       }
//     };

//   const renderContent = () => {
//     if (selectedTab === 'Home') {
//       return <PostList onGetPostsClick={handleGetPostsClick} />;
//     } else if (selectedTab === 'Trending') {
//       return <Trending />;
//     } else if (selectedTab === 'Create') {
//       return <Create />;
//     } else if (selectedTab === 'Notifications') {
//       return <Notifications />;
//     } else if (selectedTab === 'Settings') {
//       return <Settings />;
//     } else if (selectedTab === 'Profile') {
//       return <Profile />;
//     } else if (selectedTab === 'Search') {
//       return <Search />;
//     } else {
//       return <div><h2>Welcome!</h2></div>;
//     }
//   };

//   return (
//     <div className="app-container">
//       <SideBar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
//       <div className="content">
//         <Header />
//         {renderContent()}
//         <Footer />
//       </div>
//     </div>
//   );
// }

// function App() {
//   const [selectedTab, setSelectedTab] = useState('Home');

//   return (
//     <PostListProvider>
//       <AppContent selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
//     </PostListProvider>
//   );
// }

// export default App;


import { useState, useContext } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SideBar from './components/SideBar.jsx';
import Create from './components/Create.jsx';
import PostList from './components/PostList.jsx';
import Trending from './components/Trending.jsx';
import Notifications from './components/Noifications.jsx';
import Settings from './components/Settings.jsx';
import Profile from './components/Profile.jsx';
import Search from './components/Search.jsx';
import PostListProvider, { PostList as PostListContext } from './store/post-list-store.jsx';
import './App.css';

function AppContent({ selectedTab, setSelectedTab }) {
  const { addInitialPosts } = useContext(PostListContext);
  const [dataFetched, setDataFetched] = useState(false);

  if (!dataFetched) {
    fetch('https://dummyjson.com/posts')
      .then(res => res.json())
      .then(data => {
        addInitialPosts(data.posts);
      });
    setDataFetched(true);
  }

  const handleGetPostsClick = () => {
    if (!dataFetched) {
      fetch('https://dummyjson.com/posts')
        .then(res => res.json())
        .then(data => {
          addInitialPosts(data.posts);
          setDataFetched(true);
        });
    }
  };

  const renderContent = () => {
    if (selectedTab === 'Home') {
      return <PostList onGetPostsClick={handleGetPostsClick} />;
    } else if (selectedTab === 'Trending') {
      return <Trending />;
    } else if (selectedTab === 'Create') {
      return <Create />;
    } else if (selectedTab === 'Notifications') {
      return <Notifications />;
    } else if (selectedTab === 'Settings') {
      return <Settings />;
    } else if (selectedTab === 'Profile') {
      return <Profile />;
    } else if (selectedTab === 'Search') {
      return <Search />;
    } else {
      return <div><h2>Welcome!</h2></div>;
    }
  };

  return (
    <div className="app-container">
      {/* ✅ Header always on top full width */}
      <Header />

      {/* ✅ Sidebar + Content */}
      <div className="main-layout">
        <SideBar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />

        <div className="content">
          {renderContent()}
          <Footer />
        </div>
      </div>

      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        header {
          width: 100%;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .main-layout {
          display: flex;
          flex: 1;
          min-height: calc(100vh - 70px); /* adjust based on header height */
        }

        .content {
          flex-grow: 1;
          padding: 20px;
          overflow-y: auto;
          background: #f8f9fa;
        }
      `}</style>
    </div>
  );
}

function App() {
  const [selectedTab, setSelectedTab] = useState('Home');

  return (
    <PostListProvider>
      <AppContent selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
    </PostListProvider>
  );
}

export default App;
