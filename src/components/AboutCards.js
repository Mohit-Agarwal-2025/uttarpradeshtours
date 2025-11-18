import React from 'react'

const AboutCards = () => {
  return (
    <div className="container py-2" >
  <div className="row">
    <div className="col-md-6">
      <h3 className="text-center">
        Why Travel With Us ?
      </h3>
      <p className="lead fw-bold">
        Travel with us to broaden your horizons and enrich your life through diverse cultural experiences, gaining a new perspective on the world and yourself. You'll encounter different ways of life, fostering greater tolerance and understanding. Traveling provides practical, real-world education, enhances adaptability, and sparks creativity by exposing you to new art, landscapes, and cuisines. This personal growth journey creates lasting memories, strengthens social skills, and builds a deeper appreciation for humanity, all while offering opportunities for relaxation and adventure. 
      </p>
    </div>
    <div className="col-md-6"> 
      <iframe width="560" height="315" src="https://www.youtube.com/embed/Ft1CWR7QjOk?si=g7F88SIZZTIAkrXW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
  </div>
</div>
  )
}

export default AboutCards
