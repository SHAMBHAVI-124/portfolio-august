import "../styles/Certificates.css";
import CertificateCard from "./CertificatesCard";

function Certificates() {
  const certificates = [
    {
      title: "AWS Cloud",
      issuer: "Coursera",
      link: "PASTE_YOUR_AWS_CERTIFICATE_LINK_HERE",
    },
    {
      title: "Front-End Development with React",
      issuer: "Coursera",
      link: "PASTE_YOUR_REACT_CERTIFICATE_LINK_HERE",
    },
    {
      title: "Cyber Security",
      issuer: "Coursera",
      link: "PASTE_YOUR_CYBER_SECURITY_LINK_HERE",
    },
    {
      title: "Introduction to JDBC",
      issuer: "Coursera",
      link: "PASTE_YOUR_JDBC_LINK_HERE",
    },
  ];

  return (
    <section className="certificates" id="certificates">
      <h2>My Certificates</h2>

      <div className="certificate-container">
        {certificates.map((certificate) => (
          <CertificateCard
            key={certificate.title}
            certificate={certificate}
          />
        ))}
      </div>
    </section>
  );
}

export default Certificates;