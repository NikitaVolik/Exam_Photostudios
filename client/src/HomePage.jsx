export default function HomePage({user}) {
  return (
    <>
      <section className="grid cols-2 home-hero">
        <img className="hero-image" src="/images/home-hero.webp" alt="" />
        <div className="hero-content stack">
          <h1>СветКадр</h1>
          <p>Выберите интересующий зал для бронирования фотостудии и оформите заявку.</p>
          <a className="btn" href={user ? "/new" : "/login?next=/new"}>
            Оформите заявку
          </a>
        </div>
      </section>
      <section className="stack">
        <h2>Популярные залы</h2>
        <div className="grid cols-2 stack">
          <img className="grid-image" src="/images/reserve-chair.webp" alt="" />
          <img className="grid-image" src="/images/reserve-light.webp" alt="" />
          <img className="grid-image" src="/images/reserve-orange.webp" alt="" />
        </div>
      </section>
    </>
  )
}