// TEMPAT MENAMPILKAN DATA PENTING DARI DATABASE
import { Outlet } from "react-router-dom";
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Setting from "../page/Setting";
import Sidebar from "../components/Sidebar";
import { SettingUsers } from "../components/SettingsUsers";

export default function Layout(): React.JSX.Element {
  const location = useLocation();

  const [openSetting, setOpenSetting] = useState<boolean>(false);

  const [handleUsersSettings, sethandleUsersSettings] =
    useState<boolean>(false);

  return (
    <>
      <div
        className="w-screen h-screen overflow-hidden p-2 grid grid-cols-10"
        id="container-expedition"
      >
        <Sidebar openSettingsUsers={() => sethandleUsersSettings(true)} />

        {openSetting && <Setting onClose={() => setOpenSetting(false)} />}

        {handleUsersSettings && (
          <SettingUsers
            openSetting={setOpenSetting}
            closeSettingsUsers={sethandleUsersSettings}
          ></SettingUsers>
        )}
        <div>
          <Outlet context={{ location, openSetting }} />
        </div>
      </div>
    </>
  );
}
