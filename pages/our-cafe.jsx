import { CafeIntro, Seating, KitchenFilm } from "../components/Sections";
import Table from "../components/Table";
export default function Page() {
  return (
    <>
      <CafeIntro />
      <Seating />
      <Table />
      <KitchenFilm />
    </>
  );
}
