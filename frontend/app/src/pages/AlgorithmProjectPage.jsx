
import { Link } from 'react-router'
import './AlgorithmProjectPage.css'

function AlgorithmProjectPage() {
  const sections = [
    {
      title: 'Sortări și comparație',
      description:
        'Testează metodele Selection, Insertion, Merge, Quick, Heap, Counting și metodele suplimentare. Compară rezultatul și numărul de operații.',
      path: '/sortare',
      button: 'Deschide sortările',
    },
    {
      title: 'Căutări',
      description:
        'Testează căutarea secvențială, binară și metoda suplimentară pe același șir de valori.',
      path: '/cautare',
      button: 'Deschide căutările',
    },
    {
      title: 'Codificare Huffman',
      description:
        'Comprimă un text folosind frecvențele caracterelor și codurile binare generate prin algoritmul Huffman.',
      path: '/compresie',
      button: 'Deschide Huffman',
    },
    {
      title: 'Comparația metodelor',
      description:
        'Analizează complexitatea algoritmilor și compară numărul de operații pentru diferite date de intrare.',
      path: '/complexitate',
      button: 'Deschide comparația',
    },
  ]

  return (
    <div className="algorithm-project-page">
      <title>AlgoLab - Proiectarea algoritmilor</title>

      <section className="algorithm-project-hero">
        <p className="algorithm-project-label">PROIECT INDIVIDUAL</p>
        <h1>AlgoLab</h1>
        <h2>Comparator interactiv de algoritmi</h2>
        <p>
          O aplicație web în care algoritmii studiați pot fi testați,
          vizualizați și comparați folosind aceleași date de intrare.
        </p>

        <div className="algorithm-project-stats">
          <div>
            <strong>8+</strong>
            <span>sortări</span>
          </div>
          <div>
            <strong>3</strong>
            <span>căutări</span>
          </div>
          <div>
            <strong>105</strong>
            <span>teste trecute</span>
          </div>
        </div>
      </section>

      <section className="algorithm-project-grid">
        {sections.map((section) => (
          <article className="algorithm-project-card" key={section.path}>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
            <Link to={section.path}>{section.button}</Link>
          </article>
        ))}
      </section>

      <section className="algorithm-project-extra">
        <h2>Funcționalități suplimentare</h2>
        <p>
          Aplicația conține și detectarea erorilor cu codul Hamming,
          tabelă de dispersie, problema alocării și problema rucsacului.
        </p>

        <div className="algorithm-project-links">
          <Link to="/dispersie">Tabela de dispersie</Link>
          <Link to="/erori">Codul Hamming</Link>
          <Link to="/optimizare">Optimizare</Link>
        </div>
      </section>
    </div>
  )
}

export default AlgorithmProjectPage