import React from 'react';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import { homeOutline, timeOutline, personOutline } from 'ionicons/icons';
import Home from '../pages/Home';
import History from '../pages/Worker';
import Profile from '../pages/Payments';

const MainTabs: React.FC = () => {
    return (
        <IonTabs>
            <IonRouterOutlet>
                <Route exact path="/app/home">
                    <Home />
                </Route>
                <Route exact path="/app/history">
                    <History />
                </Route>
                <Route exact path="/app/profile">
                    <Profile />
                </Route>
                <Route exact path="/app">
                    <Redirect to="/app/home" />
                </Route>
            </IonRouterOutlet>

            <IonTabBar slot="bottom">
                <IonTabButton tab="home" href="/app/home">
                    <IonIcon icon={homeOutline} />
                    <IonLabel>Home</IonLabel>
                </IonTabButton>
                <IonTabButton tab="history" href="/app/history">
                    <IonIcon icon={timeOutline} />
                    <IonLabel>Workers</IonLabel>
                </IonTabButton>
                <IonTabButton tab="profile" href="/app/profile">
                    <IonIcon icon={personOutline} />
                    <IonLabel>Payments</IonLabel>
                </IonTabButton>
            </IonTabBar>
        </IonTabs>
    );
};

export default MainTabs;
