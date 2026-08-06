type Certificate = {
  title: string;
  issuer: string;
  link: string;
};

type CertificateCardProps = {
  certificate: Certificate;
};

function CertificateCard({ certificate }: CertificateCardProps) {
  return (
    <div className="certificate-card">
      <h3>{certificate.title}</h3>

      <p>{certificate.issuer}</p>

      <a
        href={certificate.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Certificate →
      </a>
    </div>
  );
}

export default CertificateCard;