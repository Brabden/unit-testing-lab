import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

//Renders with an input and a button
it('renders input and add button', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText('Enter a new task');
  const addButton = screen.getByText('Add Todo');

  expect(inputElement).toBeInTheDocument();
  expect(addButton).toBeInTheDocument();
});

//Ensure a todo is added when the button is clicked
it('it should add a todo when button is clicked', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText('Enter a new task');
  const addButton = screen.getByText('Add Todo')

  fireEvent.change(inputElement, { target : { value: 'Learning React Testing'}})
  fireEvent.click(addButton);

  expect(screen.getByText('Learning React Testing')).toBeInTheDocument();
});

//Check if a todo can be deleted
it('deletes specified todo when the delete button is clicked', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText  ('Enter a new task');
  const addButton = screen.getByText('Add Todo')

  fireEvent.change(inputElement, { target : { value: 'Learning React Testing'}})
  fireEvent.click(addButton);

  const todoItem = screen.getByText(/Learning React testing/i);
  expect (todoItem).toBeInTheDocument();

  const deleteButton = screen.getByText('Delete');
  fireEvent.click(deleteButton);

  expect(screen.queryByText(/Learning React Testing/i)).toBeNull();
});