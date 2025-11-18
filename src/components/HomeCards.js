import React from 'react'

const HomeCards = () => {
  return (

    <div className="container ">
      <h1 className="text-center mt-5" >UP TOURS</h1>
      <p className="text-center text-info mt-1 fw-bold mb-4">Explore</p>
      <div className="row mb-3" >
        <div className="col-md-4">
          <div className="card" width="18">
            <img src="https://c4.wallpaperflare.com/wallpaper/320/1011/669/taj-mahal-agra-india-4k-wallpaper-preview.jpg" height="200" className="card-img-top" alt="Agra" />
            <div className="card-body">
              <h5 className="card-title">Agra</h5>
              <p className="card-text">Agra is a historic city in India, renowned worldwide for the iconic Taj Mahal.</p>
              <a href="/" className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="/exampleModal">Contact For Details</a>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card" width="18">
            <img src="https://media.istockphoto.com/id/497055654/photo/general-view-of-kumbh-mela-festival-in-allahabad-india.jpg?s=612x612&w=0&k=20&c=W-_OXSlRX6sFl1kXPML5MCwEhE17RgaYo1CNt1l2Y8w=" height="200" className="card-img-top" alt="Prayagraj" />
            <div className="card-body">
              <h5 className="card-title">Prayagraj</h5>
              <p className="card-text">Prayagraj is a sacred city in India, famous for the Triveni Sangam, where the Ganga, Yamuna, and mythical Saraswati rivers meet.</p>
              <a href="/" className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="/exampleModal">Contact For Details</a>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card" width="18">
            <img src="https://images.unsplash.com/photo-1688287580970-70fe8e0f4bef?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bHVja25vd3xlbnwwfHwwfHx8MA%3D%3D" height="200" className="card-img-top" alt="Lucknow" />
            <div className="card-body">
              <h5 className="card-title">Lucknow</h5>
              <p className="card-text">Lucknow, the capital of Uttar Pradesh, is renowned for its rich Nawabi heritage, tehzeeb (etiquette), and exquisite cuisine.</p>
              <a href="/" className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="/exampleModal">Contact For Details</a>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-4">
          <div className="card" width="18">
            <img src="https://c0.wallpaperflare.com/preview/468/52/1015/india-varanasi-ganga-temple.jpg" height="200" className="card-img-top" alt="Banaras" />
            <div className="card-body">
              <h5 className="card-title">Banaras</h5>
              <p className="card-text">Banaras, also known as Varanasi, is one of the oldest living cities in the world, revered as the spiritual capital of India.</p>
              <a href="/" className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="/exampleModal">Contact For Details</a>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card" width="18">
            <img src="https://media.istockphoto.com/id/825268350/photo/hardiwar.jpg?s=612x612&w=0&k=20&c=eCQt-N-2-wVm_imfNFtRyOPds8-NVLuoxTkHQ8N0ESg=" height="200" className="card-img-top" alt="Haridwar" />
            <div className="card-body">
              <h5 className="card-title">Haridwar</h5>
              <p className="card-text">Haridwar is a sacred gateway to the Himalayas where the Ganga enters the plains and devotees gather for spiritual purification.</p>
              <a href="/" className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="/exampleModal">Contact For Details</a>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card" width="18">
            <img src="https://plus.unsplash.com/premium_photo-1697730334768-6e65fa8fded0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXlvZGh5YXxlbnwwfHwwfHx8MA%3D%3D" height="200" className="card-img-top" alt="Ayodhya" />
            <div className="card-body">
              <h5 className="card-title">Ayodhya</h5>
              <p className="card-text">Ayodhya is the sacred birthplace of Lord Shri Ram and a timeless center of Hindu faith and devotion.</p>
              <a href="/" className="btn btn-info" type="button" data-bs-toggle="modal" data-bs-target="/exampleModal">Contact For Details</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeCards
