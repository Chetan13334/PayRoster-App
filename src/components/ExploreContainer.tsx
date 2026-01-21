import './ExploreContainer.css';

interface ContainerProps { }

const ExploreContainer: React.FC<ContainerProps> = () => {
  return (
    <div id="container">
      <strong>Welcome to PayRoster</strong>
      <p>Manage your workforce and payments efficiently.</p>
    </div>
  );
};

export default ExploreContainer;
