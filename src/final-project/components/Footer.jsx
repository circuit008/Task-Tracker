function Footer({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;

  return (
    <footer>
      <p>Total Tasks: {total}</p>
      <p>Completed Tasks: {completed}</p>
    </footer>
  );
}

export default Footer;
