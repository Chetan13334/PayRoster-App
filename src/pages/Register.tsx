import React, { useState } from 'react';
import {
    IonContent,
    IonHeader,
    IonPage,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
    IonLoading,
    IonToast,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
} from '@ionic/react';
import { AuthService } from '../services/AuthService';
import { useHistory } from 'react-router-dom';
import '../theme/Login.css';

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const history = useHistory();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await AuthService.register(name, email, password);
            // After registration, show success and redirect to login
            setError('Registration successful! Please login.');
            setTimeout(() => history.push('/login'), 2000);
        } catch (err: any) {
            setError(err.message || 'Registration failed');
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
                                Create your account
                            </div>
                        </IonCardHeader>

                        <IonCardContent>
                            <form onSubmit={handleRegister} className="auth-input">
                                <IonItem lines="none">
                                    <IonInput
                                        type="text"
                                        placeholder="Full Name"
                                        value={name}
                                        onIonChange={(e) => setName(e.detail.value!)}
                                        required
                                    />
                                </IonItem>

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
                                    Register
                                </IonButton>
                            </form>

                            <div className="auth-footer">
                                Already have an account?{' '}
                                <span
                                    className="auth-link"
                                    onClick={() => history.push('/login')}
                                >
                                    Login
                                </span>
                            </div>
                        </IonCardContent>
                    </IonCard>
                </div>

                <IonLoading isOpen={loading} message={'Creating account...'} />
                <IonToast
                    isOpen={!!error}
                    message={error}
                    duration={3000}
                    onDidDismiss={() => setError('')}
                    color={error.includes('successful') ? 'success' : 'danger'}
                />
            </IonContent>
        </IonPage>
    );
};

export default Register;
