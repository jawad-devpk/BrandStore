import { Truck, ShieldCheck, Headset, PackageCheck } from "lucide-react";

import "./HomeSection.css";

function Benefits() {
  const benefits = [
    {
      title: "Free Shipping",
      description: "On Orders Over $50",
      icon: Truck,
      color: "blue",
    },
    {
      title: "Secure Payment",
      description: "100% Secure",
      icon: ShieldCheck,
      color: "green",
    },
    {
      title: "24/7 Support",
      description: "Get Help Anytime",
      icon: Headset,
      color: "blue",
    },
    {
      title: "Easy Returns",
      description: "30 Days Return",
      icon: PackageCheck,
      color: "blue",
    },
  ];

  return (
    <section className="benefits-section">
      {benefits.map((benefit) => {
        const Icon = benefit.icon;

        return (
          <div className="benefit-item" key={benefit.title}>
            <div className={`benefit-icon ${benefit.color}`}>
              <Icon size={31} strokeWidth={2.2} />
            </div>

            <div className="benefit-content">
              <h3>{benefit.title}</h3>

              <p>{benefit.description}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default Benefits;
