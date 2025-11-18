import React from 'react'

const LocateUs = () => {
  return (
    <div className="container py-2">
        <div className="row">
            <div className="col-md-6">




                <h3 className="text-center mb-2">
                    Locate Us Here?
                </h3>
                <iframe
                     title="locate on map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3636592.3724578735!2d78.21790495668125!3d27.113477042916344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39994e9f7b4a09d3%3A0xf6a5476d3617249d!2sUttar%20Pradesh!5e0!3m2!1sen!2sin!4v1756443872871!5m2!1sen!2sin"
                    width="600" height="450" border="0"  loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <div className="col-md-6 mt-2">


                <h3 className="text-center mb-2">
                    Our Tour Package
                </h3>
                <iframe width="560" height="450" src="https://www.youtube.com/embed/Kk2lSLGvUxI?si=5PQhQSCe-OM3rfES"
                    title="YouTube video player" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
        </div>
    </div>

  )
}

export default LocateUs
