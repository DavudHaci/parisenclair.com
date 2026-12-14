import { site } from '@/data/site';

export default function PublisherInfo() {
  const p = site.publisher;
  const isCompany = p.type === 'company';
  return (
    <section id="editeur" className="container" style={{ paddingBottom: 56 }}>
      <div className="publisher">
        <h2>Éditeur du site</h2>
        <dl>
          <div><dt>{isCompany ? 'Raison sociale' : 'Éditeur (personne physique)'}</dt><dd>{p.company}</dd></div>
          {isCompany && <div><dt>Forme juridique et capital</dt><dd>{p.legalForm} · {p.capital}</dd></div>}
          <div><dt>{isCompany ? 'Siège social' : 'Adresse'}</dt><dd>{p.address}</dd></div>
          {isCompany && <div><dt>Immatriculation</dt><dd>{p.rcs} · SIRET {p.siret}</dd></div>}
          {isCompany && <div><dt>TVA intracommunautaire</dt><dd>{p.vat}</dd></div>}
          <div><dt>Directeur de la publication</dt><dd>{p.director}</dd></div>
          <div><dt>Contact</dt><dd>{p.email} · {p.phone}</dd></div>
          <div><dt>Hébergeur</dt><dd>{site.host.name}, {site.host.address}, {site.host.phone}</dd></div>
        </dl>
      </div>
    </section>
  );
}
