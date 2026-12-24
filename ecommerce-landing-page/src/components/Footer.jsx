const columns = {
  About: ['Our story', 'Careers'],
  Help: ['Shipping', 'Returns'],
  Policy: ['Privacy', 'Terms of use'],
};

export default function Footer() {
  return (
    <footer id="footer">
      {Object.entries(columns).map(([title, items]) => (
        <div key={title}>
          <h4>{title}</h4>
          {items.map((item) => <p key={item}>{item}</p>)}
        </div>
      ))}
      <small>Dukaan is a demo store made for a college assessment.</small>
    </footer>
  );
}
