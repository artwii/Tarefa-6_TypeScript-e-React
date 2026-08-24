import { useEffect, useState } from "react";
import { Card } from "./Card";

export function RenderCards() {
  interface IPokemons {
    name: string;
  }

  const [pokemons, setPokemons] = useState<IPokemons[]>([]);

  async function getPokemons() {
    await fetch("https://pokeapi.co/api/v2/pokemon")
      .then((response) => response.json())
      .then(({ results }) => setPokemons(results));
  }

  useEffect(() => {
    getPokemons();
  }, []);

  return (
    <>
      <div
        className="grid grid-cols-2 w-full gap-x-20 gap-y-15 pt-10
          sm:pl-8 sm:pr-8 md:pl-8 md:pr-8 lg:pl-8 lg:pr-8 xl:pl-8 xl:pr-8
          sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
      >
        {pokemons.map(({ name }) => (
          <Card key={crypto.randomUUID()} name={name} />
        ))}
      </div>
    </>
  );
}
