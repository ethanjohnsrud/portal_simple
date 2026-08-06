import React from 'react';

import './dashboard.scss';

//Assets
import SAMPLE from '../0-Assets/images/dashboard-sample.png';

const Dashboard = () => {

    
    /*********************
     *   RENDER DISPLAY 
     * *******************/
    return (
        <div id='dashboard-page'>
            <img src={SAMPLE} alt='sample-dashboard' />
        </div>
    );
}
export default Dashboard;
