import { sitePath } from '../../utils/sitePath'
import { useState } from "react";
import MachineCard from "../MachineCard";
import MachineRequestModal from "../MachineRequestModal";
import { machines } from "../../data/equipment";
import "./EquipmentSection.css";
export default function EquipmentSection() {
  const [selected, setSelected] = useState(null);
  const featuredSlugs = [
    "sany-stc1200t5",
    "zoomlion-ztc1000v",
    "liebherr-ltm-1160",
    "ks-65721",
    "terex-ac100-4l",
    "is-platform-2",
  ];
  const featured = featuredSlugs
    .map((slug) => machines.find((m) => m.slug === slug))
    .filter(Boolean);
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>
              Аренда спецтехники
              <br />и услуги
            </h2>
            <span className="accent-line" />
          </div>
        </div>
        <div className="home-machine-grid">
          {featured.slice(0, 3).map((m) => (
            <MachineCard key={m.slug} machine={m} onOrder={setSelected} />
          ))}
          <div className="home-equipment-link-row">
            <a className="btn btn-outline home-equipment-link" href={sitePath('/services')}>
              Смотреть всю технику <span aria-hidden="true">→</span>
            </a>
          </div>
          {featured.slice(3).map((m) => (
            <MachineCard key={m.slug} machine={m} onOrder={setSelected} />
          ))}
        </div>
      </div>
      <MachineRequestModal
        machine={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
