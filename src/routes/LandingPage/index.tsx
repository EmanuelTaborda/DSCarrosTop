import './styles.css';

import Header from '../../components/Header';
import Carcard from '../../components/Carcard';
import Coment from '../../components/Coment';
import Footer from '../../components/Footer';

export default function LandingPage() {
  return (
    <>
     <Header />
     <h1 className="landing-title">Venha nos visitar</h1>
     <section>
       <Carcard />
       <Carcard />
     </section>
     <section className="landing-comments">
      <h1 className='landing-title'>O que estão dizendo</h1>
      <Coment />
      <Coment />
      <Coment />
      <Coment />
      <Coment />
     </section>
      <Footer />
    </>
     
      
  );
}
