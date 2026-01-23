import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonAvatar,
  IonFab,
  IonFabButton,
  IonIcon,
  IonText,
  IonModal,
  IonInput,
  IonButton,
  useIonViewWillEnter,
  IonToast,
  IonNote
} from '@ionic/react';
import { add, close } from 'ionicons/icons';
import { useState } from 'react';
import { WorkerService } from '../services/WorkerService';
import '../theme/Worker.css';

const Workers: React.FC = () => {
  const [workers, setWorkers] = useState<any[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newWage, setNewWage] = useState('');

  const fetchWorkers = async () => {
    try {
      const data = await WorkerService.getWorkers();
      setWorkers(data);
    } catch (err: any) {
      setToastMessage(err.message);
      setShowToast(true);
    }
  };

  useIonViewWillEnter(() => {
    fetchWorkers();
  });

  const handleCreateWorker = async () => {
    if (!newName || !newWage) {
      setToastMessage('Name and Wage are required');
      setShowToast(true);
      return;
    }

    try {
      await WorkerService.createWorker({
        name: newName,
        role: newRole,
        daily_wage: Number(newWage)
      });
      setShowAddModal(false);
      setNewName('');
      setNewRole('');
      setNewWage('');
      fetchWorkers();
      setToastMessage('Worker added successfully');
      setShowToast(true);
    } catch (err: any) {
      setToastMessage(err.message);
      setShowToast(true);
    }
  };

  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonTitle>Workers</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="workers-content">
        <IonList lines="none" className="workers-list">
          {workers.map(worker => (
            <IonItem key={worker._id} button detail={false} className="worker-card">
              <IonAvatar slot="start">
                <div className="worker-avatar">
                  {worker.name.charAt(0).toUpperCase()}
                </div>
              </IonAvatar>

              <IonLabel>
                <h2>{worker.name}</h2>
                <p>{worker.role || 'No Role'}</p>
              </IonLabel>

              <IonText className="wage-text">
                ₹{worker.daily_wage}/day
              </IonText>
            </IonItem>
          ))}
        </IonList>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton className="add-worker-btn" onClick={() => setShowAddModal(true)}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={showAddModal} onDidDismiss={() => setShowAddModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>Add New Worker</IonTitle>
              <IonButton slot="end" onClick={() => setShowAddModal(false)} fill="clear">
                <IonIcon icon={close} />
              </IonButton>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <IonList lines="full">
              <IonItem>
                <IonLabel position="floating">Full Name</IonLabel>
                <IonInput value={newName} onIonInput={(e) => setNewName(e.detail.value!)} />
              </IonItem>
              <IonItem>
                <IonLabel position="floating">Role</IonLabel>
                <IonInput value={newRole} onIonInput={(e) => setNewRole(e.detail.value!)} />
              </IonItem>
              <IonItem>
                <IonLabel position="floating">Daily Wage (₹)</IonLabel>
                <IonInput type="number" value={newWage} onIonInput={(e) => setNewWage(e.detail.value!)} />
              </IonItem>
            </IonList>
            <IonButton expand="block" onClick={handleCreateWorker} className="ion-margin-top">
              Create Worker
            </IonButton>
          </IonContent>
        </IonModal>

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

export default Workers;
