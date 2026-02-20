import './index.css';  
import Header from './Header';
import Footer from './Footer';
import Nav from './Nav';
import Home from './Home';
import NewPost from './NewPost';
import PostPage from './PostPage';
import About from './About';

import { BrowserRouter , Routes, Route} from 'react-router-dom';
// import { useState, useEffect } from 'react';


function App() {
  return (
    <BrowserRouter>
      
      <div className="App">
         <Header />
          <Nav /> 

          <Footer />

      </div>
      
      </BrowserRouter>
  );
}

export default App;
