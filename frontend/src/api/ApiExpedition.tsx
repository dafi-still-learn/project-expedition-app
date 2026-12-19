// TEMPAT MENAMPILKAN DATA PENTING DARI DATABASE
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import Setting from "../page/Setting";
import Sidebar from "../components/Sidebar";
import { SettingUsers } from "../components/SettingsUsers";

function ExpeditionPage() {
  const location = useLocation();

  const [openSetting, setOpenSetting] = useState<boolean>(false);

  const [handleUsersSettings, sethandleUsersSettings] =
    useState<boolean>(false);

  return (
    <>
      <div
        className="flex w-screen h-screen overflow-hidden p-2"
        id="container-expedition"
      >
        <Sidebar openSettingsUsers={() => sethandleUsersSettings(true)} />

        <Outlet context={{ location, openSetting }} />

        {openSetting && <Setting onClose={() => setOpenSetting(false)} />}

        {handleUsersSettings && (
          <SettingUsers
            openSetting={setOpenSetting}
            closeSettingsUsers={sethandleUsersSettings}
          ></SettingUsers>
        )}
      </div>
    </>
  );
}

export default ExpeditionPage;
