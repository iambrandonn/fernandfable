import { Header } from './Header.js'
import { Footer } from './Footer.js'

import './Rentals.css'

export function Rentals () {
  return (
    <div>
      <Header activeItem='rentals' />
      <main>
        <section className='rentals-section'>
          <div className='container'>
            <h1>Additional Rentals</h1>
            <div className='rentals-grid'>
              <article className='rental-item'>
                <img src='images/tablecloth.jpg' alt='Tablecloth' />
                <h2>Tablecloths</h2>
                <p>These are high quality, clean, white tablecloths!</p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
