import React from 'react';
import { Provider } from "./components/ui/provider";
import { Toaster } from "./components/ui/toaster";
import {  BrowserRouter } from 'react-router-dom';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import ChatProvider from './Context/ChatProvider';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  
    <BrowserRouter>
    <ChatProvider>
    <Provider>
    <App />
    <Toaster/>
    </Provider>
        </ChatProvider>
    </BrowserRouter>

  
);


