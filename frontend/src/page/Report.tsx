import { DiagramLine } from "../components/DiagramLine";
import { FilterReport } from "../services/filterReport";
import { useState } from "react";
import { DiagramLineReport } from "../services/DiagramLineReport";

type filterReportProps = {
  jumlah: [];
  waktu: [];
};

function Laporan() {
  const [filterData, setFilterData] = useState<filterReportProps | null>(null); //berisi filter data
  const [loading, setLoading] = useState<boolean>(false);
  const [topic, setTopic] = useState<string>("");

  // const formattedLabels =
  //   filterData.waktu.map((tanggal) => {
  //     return new Date(tanggal).toLocaleDateString("id-ID", {
  //       day: "numeric",
  //       month: "short",
  //       year: "numeric",
  //     });
  //   }) ?? [];

  console.log("ini isi dari filter data ", filterData);
  if (loading) {
    return (
      <>
        <h1>masih mencari data...</h1>
      </>
    );
  }

  return (
    <>
      <section
        className="w-screen h-screen overflow-hidden"
        id="Container-report"
      >
        <div className="w-full h-full" id="report">
          <div className="grid gap-6 grid-rows-8 w-full h-full overflow-hidden">
            <div className="row-span-3 report-card">
              <FilterReport
                setfilterData={setFilterData}
                setLoading={setLoading}
                setTopicDiagram={setTopic}
              />
            </div>
            <div className="row-span-5 grid grid-cols-2 gap-4 overflow-y-auto report-card">
              {filterData &&
              "jumlah" in filterData &&
              filterData.jumlah.length > 0 ? (
                <DiagramLine
                  data={filterData.jumlah}
                  labels={filterData.waktu.map((item) =>
                    new Date(item).toLocaleDateString("id-ID"),
                  )}
                  titleChart={topic}
                  typeChart={"line"}
                />
              ) : (
                <DiagramLineReport />
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Laporan;
