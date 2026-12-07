import { useState } from "react";
import baseURL from "../api/Axios";
import { useAuth } from "../auth/AuthContext";
import React from "react";

type FilterReportProps = {
  filterData: (data: any) => void;
  setLoading: (loading: boolean) => void;
};

export const FilterReport = ({
  filterData,
  setLoading,
}: FilterReportProps): React.JSX.Element => {
  const [topic, setTopic] = useState<string>("paket");
  const [waktu, setWaktu] = useState<string>("7");
  const { token } = useAuth();

  const HandleReportFilter = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!topic || !waktu) {
      alert("Silakan pilih topik dan rentang waktu terlebih dahulu!");
      return;
    }

    try {
      setLoading(true);
      const response = await baseURL.get(
        `/laporan/filter?topic=${topic}&waktu=${waktu}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log("isi dari filter data report ", response.data);
      filterData(response.data);
    } catch (err) {
      console.log(
        "terjadi error pada pengambilan data berdasarkan filter di report backend!!",
        err,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div>
        <form
          onSubmit={HandleReportFilter}
          className="flex flex-col gap-3 w-full h-full"
        >
          <h1>Filter Report</h1>
          <div className="flex flex-col gap-1" id="label-input">
            <h1>Topik</h1>
            <label htmlFor="topic-paket">
              Paket
              <input
                id="topic-paket"
                type="radio"
                name="topic"
                value="paket"
                checked={topic === "paket"}
                onChange={(e) => setTopic(e.target.value)}
              />
            </label>

            <label htmlFor="topic-pelanggan">
              Pelanggan
              <input
                id="topic-pelanggan"
                type="radio"
                name="topic"
                value="pelanggan"
                checked={topic === "pelanggan"}
                onChange={(e) => setTopic(e.target.value)}
              />
            </label>

            <label htmlFor="topic-omset">
              Omset
              <input
                id="topic-omset"
                type="radio"
                name="topic"
                value="omset"
                checked={topic === "omset"}
                onChange={(e) => setTopic(e.target.value)}
              />
            </label>

            <label htmlFor="topic-unit">
              Unit operasional
              <input
                id="topic-unit"
                type="radio"
                name="topic"
                value="unit_operasional"
                checked={topic === "unit_operasional"}
                onChange={(e) => setTopic(e.target.value)}
              />
            </label>
          </div>

          <div>
            <h1>waktu</h1>

            <select
              value={waktu}
              onChange={(e) => setWaktu(e.target.value)}
            >
              <option value="3">3 hari</option>
              <option value="7">7 hari</option>
              <option value="14">14 hari</option>
              <option value="30">30 hari</option>
            </select>
          </div>

          <button type="submit" className="button-form">
            filter
          </button>
        </form>
      </div>
    </>
  );
};
