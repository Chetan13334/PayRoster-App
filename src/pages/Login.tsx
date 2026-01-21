import React, { useState } from 'react';
import {
    IonContent,
    IonPage,
    IonItem,
    IonCardHeader,
    IonCardTitle,
    IonInput,
    IonButton,
    IonText,
    IonLoading,
    IonToast,
    IonCard,
    IonCardContent
} from '@ionic/react';
import { AuthService } from '../services/AuthService';
import { useHistory } from 'react-router-dom';
import '../theme/Login.css';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const history = useHistory();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await AuthService.login(email, password);
            history.push('/app/home');
        } catch (err: any) {
            setError(err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <IonPage>
            <IonContent className="auth-content">
                <div className="auth-container">
                    <IonCard className="auth-card">
                        <IonCardHeader>
                            <IonCardTitle className="auth-title">
                                PayRoster
                            </IonCardTitle>
                            <div className="auth-subtitle">
                                Sign in to continue
                            </div>
                        </IonCardHeader>

                        <IonCardContent>
                            <form onSubmit={handleLogin} className="auth-input">
                                <IonItem lines="none">
                                    <IonInput
                                        type="email"
                                        placeholder="Email"
                                        value={email}
                                        onIonChange={(e) => setEmail(e.detail.value!)}
                                        required
                                    />
                                </IonItem>

                                <IonItem lines="none">
                                    <IonInput
                                        type="password"
                                        placeholder="Password"
                                        value={password}
                                        onIonChange={(e) => setPassword(e.detail.value!)}
                                        required
                                    />
                                </IonItem>

                                <IonButton
                                    expand="block"
                                    type="submit"
                                    className="primary-btn ion-margin-top"
                                >
                                    Sign In
                                </IonButton>
                            </form>

                            <div className="auth-footer">
                                Don’t have an account?{' '}
                                <span
                                    className="auth-link"
                                    onClick={() => history.push('/register')}
                                >
                                    Create one
                                </span>
                            </div>
                        </IonCardContent>
                    </IonCard>
                </div>

                <IonLoading isOpen={loading} message={'Signing in...'} />
                <IonToast
                    isOpen={!!error}
                    message={error}
                    duration={3000}
                    onDidDismiss={() => setError('')}
                    color="danger"
                />
            </IonContent>

        </IonPage>
    );
};

export default Login;