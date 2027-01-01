import AutoScroll from "../components/AutoScroll";
import {
  Hero,
  Lakeside,
  Seating,
  MenuBook,
  Coffee,
  Coolers,
  Gallery,
  Events,
  Kitchen,
  Visit,
} from "../components/Sections";
import Table from "../components/Table";
export default function Page() {
  return (
    <>
      <Hero />
      <Table />
      <Lakeside />
      <Seating />
      <MenuBook />
      <Coffee />
      <Coolers />
      <div className="journey memories">
        <Gallery />
      </div>
      <div id="picks" className="journey">
        <div className="pickStage" />
      </div>
      <Events />
      <Kitchen />
      <Visit />
      <AutoScroll />
    </>
  );
}
