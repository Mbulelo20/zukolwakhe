import { fireEvent, render, screen } from '@testing-library/react'
import emailjs from '@emailjs/browser'
import BasicExample from './Form'

jest.mock('@emailjs/browser', () => ({
  __esModule: true,
  default: {
    sendForm: jest.fn(),
  },
}))

const fillContactForm = () => {
  fireEvent.change(screen.getByRole('textbox', { name: 'Your email' }), {
    target: { value: 'visitor@example.com' },
  })
  fireEvent.change(screen.getByRole('textbox', { name: 'Comments' }), {
    target: { value: 'Hello, I would like to visit.' },
  })
}

test('submits the contact form and shows confirmation', async () => {
  emailjs.sendForm.mockResolvedValue({ status: 200, text: 'OK' })
  render(<BasicExample />)
  fillContactForm()

  fireEvent.click(screen.getByRole('button', { name: 'Send' }))

  expect(await screen.findByRole('status')).toHaveTextContent('Your message has been sent')
  expect(emailjs.sendForm).toHaveBeenCalledWith(
    'service_yp838v9',
    'template_f90yrci',
    expect.any(HTMLFormElement),
    { publicKey: 'user_gliSFWQT1Y7S20Cz3Dug6' },
  )
})

test('shows an error when the contact form cannot be sent', async () => {
  const error = new Error('EmailJS unavailable')
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {})
  emailjs.sendForm.mockRejectedValue(error)
  render(<BasicExample />)
  fillContactForm()

  fireEvent.click(screen.getByRole('button', { name: 'Send' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('We could not send your message')
  expect(consoleError).toHaveBeenCalledWith('EmailJS form submission failed:', error)
  consoleError.mockRestore()
})
