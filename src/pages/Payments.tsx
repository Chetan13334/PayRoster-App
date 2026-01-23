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
    IonCardContent,
    IonSelect,
    IonSelectOption,
    useIonViewWillEnter,
    IonToast
} from '@ionic/react';
import { useState } from 'react';
import { WorkerService } from '../services/WorkerService';
import { PaymentService } from '../services/PaymentService';
import '../theme/Payments.css';

const Payments: React.FC = () => {
    const [workers, setWorkers] = useState<any[]>([]);
    const [selectedWorker, setSelectedWorker] = useState<string>('');
    const [type, setType] = useState<'salary' | 'extra'>('salary');
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [summary, setSummary] = useState<any>({ totalSalary: 0, totalExtra: 0, totalPaid: 0 });

    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const fetchData = async () => {
        try {
            const workerData = await WorkerService.getWorkers();
            setWorkers(workerData);
        } catch (err: any) {
            setToastMessage('Error loading workers');
            setShowToast(true);
        }
    };

    useIonViewWillEnter(() => {
        fetchData();
    });

    const handleWorkerChange = async (workerId: string) => {
        setSelectedWorker(workerId);
        if (workerId) {
            try {
                const summaryData = await PaymentService.getPaymentSummary(workerId);
                setSummary(summaryData);
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleAddPayment = async () => {
        if (!selectedWorker || !amount) {
            setToastMessage('Please select a worker and enter an amount');
            setShowToast(true);
            return;
        }

        try {
            await PaymentService.createPayment({
                worker_id: selectedWorker,
                amount: Number(amount),
                type,
                note,
                payment_date: new Date().toISOString()
            });

            setAmount('');
            setNote('');
            setToastMessage('Payment added successfully');
            setShowToast(true);

            // Refresh summary
            const summaryData = await PaymentService.getPaymentSummary(selectedWorker);
            setSummary(summaryData);
        } catch (err: any) {
            setToastMessage(err.message);
            setShowToast(true);
        }
    };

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
                                <IonText className="summary-label">Total Salary</IonText>
                                <h2 className="summary-value">₹{summary.totalSalary}</h2>
                            </div>
                            <div>
                                <IonText className="summary-label">Total Extra</IonText>
                                <h2 className="summary-value balance">₹{summary.totalExtra}</h2>
                            </div>
                        </div>
                        <div style={{ textAlign: 'center', marginTop: '10px' }}>
                            <IonText className="summary-label">Total Paid</IonText>
                            <h2 className="summary-value" style={{ color: 'var(--ion-color-primary)' }}>₹{summary.totalPaid}</h2>
                        </div>
                    </IonCardContent>
                </IonCard>

                <IonList lines="none" className="payment-form">
                    <IonItem lines="none" className="input-card">
                        <IonLabel position="floating">Select Worker</IonLabel>
                        <IonSelect value={selectedWorker} onIonChange={(e) => handleWorkerChange(e.detail.value)}>
                            {workers.map(w => (
                                <IonSelectOption key={w._id} value={w._id}>{w.name}</IonSelectOption>
                            ))}
                        </IonSelect>
                    </IonItem>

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
                            onIonInput={(e) => setAmount(e.detail.value!)}
                        />
                    </IonItem>

                    <IonItem lines="none" className="input-card">
                        <IonLabel position="floating">Note (optional)</IonLabel>
                        <IonInput value={note} onIonInput={(e) => setNote(e.detail.value!)} />
                    </IonItem>

                    <IonButton expand="block" className="pay-btn" onClick={handleAddPayment}>
                        Add Payment
                    </IonButton>
                </IonList>

                <IonToast
                    isOpen={showToast}
                    onDidDismiss={() => setShowToast(false)}
                    message={toastMessage}
                    duration={2000}
                />
            </IonContent>
        </IonPage>
    );
};

export default Payments;
