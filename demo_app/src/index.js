import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';


import Sem from './SemLab/Sem';
import Taskli from './SemLab/Taskli';
import FormHandling from './Lab/FormHandling';
import Homeappa from './Configuration/Homeappa';
import Configurationapp from './Configuration/Configurationapp';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <Sem/>
  {/* <FormHandling/> */}
  {/* <Taskli/> */}
  {/* <Configurationapp/> */}
   </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
