import { Evening, Events, Seating } from "../components/Sections";
export default function Page() {
  return (
    <>
      <div className="journey celebrations">
        <Events />
      </div>
      <Evening />
      <Seating />
    </>
  );
}
