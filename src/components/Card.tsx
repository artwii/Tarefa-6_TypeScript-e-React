interface Props {
  name: string;
}

export function Card({ name }: Props) {
  return (
    <p className="flex items-center justify-center w-32 h-16 bg-cyan-200 border-2 border-cyan-700 rounded-2xl shadow-xl transition all ease-in-out hover:transform-[scale(1.1)]">
      {name.toUpperCase()}
    </p>
  );
}
