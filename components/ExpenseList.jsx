import useSWR from "swr";

const fetcher = (url) => fetch(url).then(res => res.json());

export default function ExpenseList() {

  const { data, error } = useSWR("/api/expenses", fetcher);

  if (!data) return <p>Loading...</p>;

  return (
    <div>

      {data.map(exp => (
        <div key={exp.id}>

          <h3>{exp.title}</h3>
          <p>{exp.amount}</p>
          <p>{exp.category}</p>

        </div>
      ))}

    </div>
  );
}