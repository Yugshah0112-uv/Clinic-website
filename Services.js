import React from "react";
import "./App.css";

function Services() {
  const services = [
    {
      title: "General Checkup",
      img: "https://media.istockphoto.com/id/1255590983/photo/one-nurse-looking-at-the-medical-ventilator-screen.jpg?s=612x612&w=0&k=20&c=hgpjeeUhQsU8IR2yVvadZI5tcpYn29dD15Q_Nmpf80c=",
      desc: "Comprehensive health checkups for all age groups."
    },
    {
      title: "Pediatrics",
      img: "https://media.istockphoto.com/id/1213336906/photo/happy-little-preschool-girl-giving-high-five-to-male-doctor.jpg?s=612x612&w=0&k=20&c=i9V2Zhj5MLEs7SiKxq5B3h5M1pC8Fz5AaJyuk6fVBBk=",
      desc: "Specialized care for infants, children, and adolescents."
    },
    {
      title: "Dental Care",
      img: "https://media.istockphoto.com/id/532170854/photo/open-female-mouth-during-oral-checkup-at-the-dentist-selective.jpg?s=612x612&w=0&k=20&c=YAA3Vr87bvypHCQI6K1rlcsSJAd5fMiXwqI7Jc3DDKo=",
      desc: "Advanced dental treatments and oral care services."
    },
    {
      title: "Cardiology",
      img: "https://media.istockphoto.com/id/182157308/photo/cardiologist-doctor-in-the-operation-room.jpg?s=612x612&w=0&k=20&c=1Sg-qJogNOoJEb7mgxoB8sVo86c7nCg4a32R-bfAt44=",
      desc: "Heart health monitoring and cardiology consultations."
    },
    {
      title: "Physiotherapy",
      img: "https://media.istockphoto.com/id/805089584/photo/just-relax-ill-take-care-of-the-rest.jpg?s=612x612&w=0&k=20&c=QRmBhp-E_v8rFStb7hkgHmcz2ZrsAW2AdWcZxINhsvc=",
      desc: "Rehabilitation and recovery treatments by experts."
    },
    {
      title: "Emergency Care",
      img: "https://media.istockphoto.com/id/1139755582/photo/medical-equipment-on-the-background-of-group-of-health-workers-in-the-icu.jpg?s=612x612&w=0&k=20&c=f_37WYj_UmZ2Ac7dGG5dN42wP98_xIpsbLP4RUW270Q=",
      desc: "24/7 emergency medical care with modern facilities."
    }
  ];

  return (
    <div className="services-page">
      <h1 className="animate-fade">Our Services</h1>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card animate-zoom">
            <img src={service.img} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
