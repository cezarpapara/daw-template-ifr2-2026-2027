import { useState } from 'react';
import Card from '../components/Card';
import PageTitle from '../components/PageTitle';
const sections = [
  { id: 1, title: 'Backend', text: 'Symfony 8 și PHP 8.5 expun un API JSON.' },
  { id: 2, title: 'Frontend', text: 'React 19 afișează datele primite de la API.' },
  { id: 3, title: 'Baza de date', text: 'PostgreSQL 18 păstrează datele.' },


{
  id: 4,
  title: 'Docker',
  text: 'Docker permite rularea aplicației în containere.',
  image: '/docker.png',
  imageAlt: 'Sigla Docker cu balena albastră'
},

];

export default function AboutPage() {
  const [count, setCount] = useState(0);
  return (
    <section>
   <title>Despre – DAW</title>   
<PageTitle
  title="Despre proiect"
  subtitle="Aplicație realizată la laboratorul de PW/DAW, 2026–2027."
/>

<p>Număr de secțiuni: {sections.length}</p>
<p>Contor: {count}</p>

<button onClick={() => setCount(count + 1)}>
  Incrementează
</button>

<button onClick={() => setCount(0)}>
  Resetează
</button>

      <div className="info-card-grid">
        {sections.map((section) => (
          <Card
            key={section.id}
            title={section.title}
            text={section.text}
            image={section.image}
            imageAlt={section.imageAlt}
          />
        ))}
      </div>
    </section>
  );
}
