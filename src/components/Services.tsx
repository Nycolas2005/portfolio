import { Asterisk } from 'lucide-react'
import './Services.css'

const services = ['Landing pages', 'Websites', 'E-commerce', 'Aplicações web']

export function Services() {
  return (
    <section aria-label="Serviços" className="services">
      <div className="service-track">
        {[0, 1, 2].map((copy) => (
          <ul key={copy} aria-hidden={copy !== 0}>
            {services.map((service) => (
              <li key={service}>
                <Asterisk aria-hidden="true" />
                {service}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
