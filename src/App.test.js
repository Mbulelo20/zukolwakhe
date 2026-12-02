import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import App from './App'

beforeEach(() => {
  window.history.replaceState({}, '', '/')
})

test('the Events navigation opens the events landing page and its archive', () => {
  render(<App />)

  fireEvent.click(screen.getAllByRole('link', { name: 'Events' })[0])
  expect(screen.getByRole('heading', { name: 'Gather, celebrate, grow.' })).toBeInTheDocument()

  fireEvent.click(screen.getByRole('link', { name: /Explore event highlights/ }))
  expect(screen.getByRole('heading', { name: 'Life together, through the years' })).toBeInTheDocument()
})

test('the previous What’s happening URL redirects to the events archive', async () => {
  window.history.replaceState({}, '', '/whatshappening')
  render(<App />)

  expect(await screen.findByRole('heading', { name: 'Life together, through the years' })).toBeInTheDocument()
  await waitFor(() => expect(window.location.pathname).toBe('/events/archive'))
})
