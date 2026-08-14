function Header({ title, subtitle }) {
  return (
    <div className="header">
      <h1>{title}</h1>
      {/* && Operator: only show subtitle if it exists */}
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </div>
  );
}

export default Header;
