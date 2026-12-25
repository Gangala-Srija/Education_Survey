
import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

export default function SlidBar() {
  return (
    <div className="container w-auto">

      <div
        id="carouselExampleAutoplaying"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >

        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="https://bvkgroup.org/images/about/Punganuru.jpeg"
              className="d-block w-100 rounded-5"
              alt="Slide 1"
              style={{ height: '470px', objectFit: 'cover' }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://d3bat55ebwjhsf.cloudfront.net/schools/cover/user_root_user%40ezy.com/b.jpg"
              className="d-block w-100 rounded-5"
              alt="Slide 2"
              style={{ height: '470px', objectFit: 'cover' }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://bvkgroup.org/images/about/Punganuru.jpeg"
              className="d-block w-100 rounded-5"
              alt="Slide 3"
              style={{ height: '470px', objectFit: 'cover' }}
            />
          </div>

        </div>

      </div>

    </div>
  )
}
