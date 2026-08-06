import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Slide, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import './App.scss';

import AppContent from './AppContent';

const App = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/portal/' element={ <Navigate to='/portal/dashboard' /> }/>
            <Route path='/portal/*' element={<AppContent/>}/>
            <Route path='*' element={ <Navigate to='/portal/dashboard' /> }/>
        </Routes>
        <ToastContainer
            position='top-right'
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={true}
            pauseOnHover={true}
            transition={Slide}
            limit={3}
            theme='light'
            />
    </BrowserRouter>
  );
}

export default App;
