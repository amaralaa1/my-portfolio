
import React, { useRef, useState } from 'react'
import './contact.css'

import { MdOutlineEmail } from 'react-icons/md'
import { FaLinkedin } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'
import emailjs from '@emailjs/browser'

const ContactData = [
  {
    id: 1,
    icon: <MdOutlineEmail />,
    title: 'Email',
    info: 'amaralaaa209@gmail.com',
    link: 'https://mail.google.com/mail/?view=cm&fs=1&to=amaralaaa209@gmail.com&su=Contact from Portfolio'
  },
  {
    id: 2,
    icon: <FaLinkedin />,
    title: 'LinkedIn',
    info: 'Ammar Alaa',
    link: 'https://www.linkedin.com/in/ammar-alaa1/'
  },
  {
    id: 3,
    icon: <BsWhatsapp />,
    title: 'WhatsApp',
    info: '01035682279',
    link: 'https://wa.me/201035682279'
  }
]

function Contact() {
  const form = useRef()
  const [isSending, setIsSending] = useState(false)
  const [messageStatus, setMessageStatus] = useState('')

  const sendEmail = async (e) => {
    e.preventDefault()

    setIsSending(true)
    setMessageStatus('')

    try {
      await emailjs.sendForm(
        'service_iw2a6hc',
        'template_7uxh6hj',
        form.current,
        'GGf0zpk-U8SACtta9'
      )

      setMessageStatus('Your message has been sent successfully!')
      form.current.reset()
    } catch (error) {
      console.error('Email sending error:', error)
      setMessageStatus('Something went wrong. Please try again.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section className='contact' id='contact'>
      <div className="top_section">
        <h2>Contact Me</h2>
        <h5>Get in touch with me</h5>
      </div>

      <div className="container contact_container">
        <div className="contact_options">
          {ContactData.map(({ id, icon, title, info, link }) => (
            <article key={id} className='contact_option'>
              {icon}
              <h4>{title}</h4>
              <h5>{info}</h5>

              <a
                href={link}
                target='_blank'
                rel='noreferrer'
              >
                {title === 'Email' ? 'Send Email' : 'Contact Me'}
              </a>
            </article>
          ))}
        </div>

        <form ref={form} onSubmit={sendEmail}>
          <input
            type='text'
            placeholder='Your Full Name'
            name='name'
            required
          />

          <input
            type='email'
            placeholder='Your Email Address'
            name='email'
            required
          />

          <textarea
            name='message'
            rows={8}
            placeholder='Write Your Message'
            required
          />

          {messageStatus && (
            <p className="contact_message_status" role="status">
              {messageStatus}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSending}
          >
            {isSending ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
