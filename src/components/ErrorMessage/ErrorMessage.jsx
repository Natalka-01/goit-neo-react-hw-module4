const ErrorMessage = ({ message = "Oops! Something went wrong. Try reloading the page." }) => (
  <p style={{ textAlign: 'center', color: 'red', margin: '20px' }}>{message}</p>
);

export default ErrorMessage;