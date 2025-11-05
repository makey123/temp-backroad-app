import Title from "./title";
import { ServicesData } from "../data";
import ServicesBlock from "./servicesBlock";
const Services = () => {
  return (
    <section className="section services" id="services">
      <Title title="Our" subTitle="Services" />
      <div className="section-center services-center">
        {ServicesData.map((items) => {
          const { id, icon, title, text } = items;
          return (
            <ServicesBlock key={id} icon={icon} title={title} text={text} />
          );
        })}
      </div>
    </section>
  );
};
export default Services;
