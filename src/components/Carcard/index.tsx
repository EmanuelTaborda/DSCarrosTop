import './styles.css';
import CarImg from '../../assets/carImg.svg';

export default function Carcard() {
  return (
    <div className="car-card">
      <img className="car-image" src={CarImg} alt="Carro" />
      <p>Lorem ipsum dolor</p>
    </div>
  );
}

