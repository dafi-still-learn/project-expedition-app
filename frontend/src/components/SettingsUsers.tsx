import React from "react";
import { Cog, DoorOpenAlt } from "@boxicons/react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

type SettingUsersProps = {
  openSetting: any;
  closeSettingsUsers: any;
};

export const SettingUsers = ({
  openSetting,
  closeSettingsUsers,
}: SettingUsersProps): React.JSX.Element => {
  const { logout } = useAuth();

  const navigate = useNavigate();

  function handleLogOut() {
    console.log("TOMBOL LOGOUT SUDAH DITEKAN");
    navigate("/login");
    logout();
  }
  return (
    <>
      <div className="w-100 h-80 fixed flex gap-3 bg-white z-1000 rounded-xl translate-x-[-50%] translate-y-[-50%] top-[50%] left-[50%] outline-2 p-10">
        <div className="flex place-items-center w-full h-full flex-col">
          <div>
            <button
              onClick={() => {
                openSetting(true);
                closeSettingsUsers(false);
              }}
              className="flex"
            >
              <Cog />
              Pengaturan
            </button>
          </div>
          <div>
            <button onClick={handleLogOut} className="flex">
              <DoorOpenAlt />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
