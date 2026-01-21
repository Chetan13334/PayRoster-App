import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonSegment,
    IonSegmentButton,
    IonList,
    IonText,
    IonCard,
    IonCardContent
} from '@ionic/react';
import { useState } from 'react';
import '../theme/Payments.css';

const Payments: React.FC = () => {
    const [type, setType] = useState<'salary' | 'extra'>('salary');
    const [amount, setAmount] = useState('');

    return (
        <IonPage>
            <IonHeader translucent>
                <IonToolbar>
                    <IonTitle>Add Payment</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent fullscreen className="payment-content">
                <IonCard className="summary-card">
                    <IonCardContent>
                        <div className="summary-row">
                            <div>
                                <IonText className="summary-label">Total Paid</IonText>
                                <h2 className="summary-value">₹24,500</h2>
                            </div>
                            <div>
                                <IonText className="summary-label">Balance</IonText>
                                <h2 className="summary-value balance">₹3,500</h2>
                            </div>
                        </div>
                    </IonCardContent>
                </IonCard>

                <IonList lines="none" className="payment-form">
                    <IonSegment
                        value={type}
                        onIonChange={(e) => setType(e.detail.value as any)}
                        className="payment-segment"
                    >
                        <IonSegmentButton value="salary">
                            <IonLabel>Salary</IonLabel>
                        </IonSegmentButton>
                        <IonSegmentButton value="extra">
                            <IonLabel>Extra</IonLabel>
                        </IonSegmentButton>
                    </IonSegment>

                    <IonItem lines="none" className="input-card">
                        <IonLabel position="floating">Amount</IonLabel>
                        <IonInput
                            type="number"
                            value={amount}
                            onIonChange={(e) => setAmount(e.detail.value!)}
                        />
                    </IonItem>

                    <IonItem lines="none" className="input-card">
                        <IonLabel position="floating">Note (optional)</IonLabel>
                        <IonInput />
                    </IonItem>

                    <IonButton expand="block" className="pay-btn">
                        Add Payment
                    </IonButton>
                </IonList>
            </IonContent>
        </IonPage>
    );
};

export default Payments;
