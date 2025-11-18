import React from 'react'

const ContactForm = () => {
    return (
        <div className="container py-5">
            <h3 className="text-center mb-4">Contact Us</h3>
            <div className="row">
                <div className="col-md-6">
                    <img className="mt-2"
                        src="https://static.vecteezy.com/system/resources/thumbnails/059/554/700/small/travel-text-on-plastic-cubes-with-toy-airplane-placed-on-world-map-travel-and-destination-concept-photo.jpg"
                        height="400" alt="contact" />
                </div>
                <div className="col-md-6">
                    <form>
                        <div className="mb-3">
                            <label for="exampleInputEmail1" className="form-label">Email address</label>
                            <input type="email" className="form-control" placeholder="Enter your email address"
                                id="exampleInputEmail1" aria-describedby="emailHelp" />
                            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                        </div>
                        <div className="mb-3">
                            <label for="name" className="form-label">Name</label>
                            <input type="text" className="form-control" placeholder="Enter your name" id="name" />
                        </div>
                        <div className="mb-3">
                            <label for="message" className="form-label">Message</label>
                            <textarea className="form-control" placeholder="Enter your message" name="text" rows="4"
                                id="text"></textarea>
                        </div>
                        <div className="mt-4">
                            <button type="button" className="btn btn-info w-100">Send Message</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

    )
}

export default ContactForm
