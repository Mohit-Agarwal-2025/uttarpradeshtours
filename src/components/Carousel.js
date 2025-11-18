import React from 'react'

const Carousel = () => {
  return (
    <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="https://cdn.pixabay.com/photo/2018/01/16/20/39/india-3086808_1280.jpg" className="d-block w-100" alt="Banaras" height="500"/>
    </div>
    <div className="carousel-item">
      <img src="https://t4.ftcdn.net/jpg/01/45/41/29/360_F_145412948_LsgC7zqFoXgxaEj9YP9Jd8ZYXiJMNa9Y.jpg" className="d-block w-100" alt="Mathura" height="500"/>
    </div>
    <div className="carousel-item">
      <img src="https://t4.ftcdn.net/jpg/04/37/75/97/360_F_437759735_EdmeekgnZ7rk8x3cyXi2yBfWJSGSSsCX.jpg" className="d-block w-100" alt="Vrindavan" height="500"/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>

  )
}

export default Carousel
