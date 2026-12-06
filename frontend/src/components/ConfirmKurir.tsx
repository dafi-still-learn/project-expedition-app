import React, { ReactNode } from "react";

export const ConfirmKurir = ({ onConfirm }: any): React.JSX.Element => {
  return (
    <>
      <div className="fixed w-100 grid grid-row-1 top-100 left-200 bg-red-200">
        <h1>data kurir berhasil ditambahkan!</h1>

        <button onClick={onConfirm}>oke</button>
      </div>
    </>
  );
};
