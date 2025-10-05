export default function Card({ nombre, puesto, salario }) {
  return (
    <div className="card">
      <h3>{nombre}</h3>
      <p><strong>Puesto:</strong> {puesto}</p>
      <p><strong>Salario:</strong> ${salario}</p>
    </div>
  );
}
