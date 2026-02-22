import countryFacts from "../api/countryData.json";

export const About = () => {
  return (
    <section className="section-about container">
      <h2 className="container-title">
        Here are the Interesting Facts
        <br />
        we’re proud of
      </h2>

      <div className="gradient-cards">
        {Array.isArray(countryFacts)
          ? countryFacts.map((country) => {
              const { id, countryName, capital, population, interestingFact } =
                country;
              return (
                <div className="card" key={id}>
                  <article
                    className="container-card bg-blue-box"
                    aria-label={countryName}
                  >
                    <p className="card-title">{countryName}</p>
                    <p>
                      <span className="card-description">Capital:</span>
                      {capital}
                    </p>
                    <p>
                      <span className="card-description">Population:</span>
                      {new Intl.NumberFormat().format(population)}
                    </p>
                    <p>
                      <span className="card-description">Interesting Fact:</span>
                      {interestingFact}
                    </p>
                  </article>
                </div>
              );
            })
          : null}
      </div>
    </section>
  );
};
