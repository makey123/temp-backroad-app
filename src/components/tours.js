import Title from "./title";
import { ToursData } from "../data";
import ToursBlock from "./ToursBlock";
const Tours = () => {
  return (
    <section className="section" id="tours">
      <Title title="Featured" subTitle="Tours" />

      <div className="section-center featured-center">
        {ToursData.map((content) => {
          const {
            image,
            tourDate,
            title,
            text,
            location,
            duration,
            price,
            id,
          } = content;
          return (
            <ToursBlock
              key={id}
              image={image}
              tourDate={tourDate}
              title={title}
              text={text}
              location={location}
              duration={duration}
              price={price}
            />
          );
        })}
      </div>
    </section>
  );
};
export default Tours;
