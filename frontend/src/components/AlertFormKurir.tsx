import React, { ReactNode } from "react";

export const ConfirmAlertKurir = ({
  onConfirmAlert,
}: any): React.JSX.Element => {
  return (
    <>
      <div className="fixed w-100 grid grid-row-1 top-100 left-200 bg-red-200">
        <h1>nama kurir sudah digunakan!</h1>

        <button onClick={onConfirmAlert}>oke</button>
      </div>
    </>
  );
};
