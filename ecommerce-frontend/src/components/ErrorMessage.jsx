export default function ErrorMessage({ message }) {
  return (
    <div className="status" role="alert">
      <p>Something went wrong: {message}</p>
      <button onClick={() => window.location.reload()}>Try again</button>
    </div>
  );
}
