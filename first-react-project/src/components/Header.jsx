function Header({ totalCount }) {
  return (
    <header className="header">
      <h1>First React Project</h1>
      <p>Bootcamp Student Directory</p>
      <span>{totalCount} students</span>
    </header>
  );
}

export default Header;