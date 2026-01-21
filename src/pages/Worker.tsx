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
  IonText
} from '@ionic/react';
import { add } from 'ionicons/icons';
import '../theme/Worker.css';

const Workers: React.FC = () => {
  const workers = [
    { id: 1, name: 'Ramesh Kumar', role: 'Mason', wage: 700 },
    { id: 2, name: 'Suresh Patil', role: 'Helper', wage: 500 },
    { id: 3, name: 'Mahesh Yadav', role: 'Carpenter', wage: 800 }
  ];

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
            <IonItem key={worker.id} button detail={false} className="worker-card">
              <IonAvatar slot="start">
                <div className="worker-avatar">
                  {worker.name.charAt(0)}
                </div>
              </IonAvatar>

              <IonLabel>
                <h2>{worker.name}</h2>
                <p>{worker.role}</p>
              </IonLabel>

              <IonText className="wage-text">
                ₹{worker.wage}/day
              </IonText>
            </IonItem>
          ))}
        </IonList>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton className="add-worker-btn">
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Workers;
