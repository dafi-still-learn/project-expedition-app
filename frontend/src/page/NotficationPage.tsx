export const NotificationPage = ({ setClose }: any): React.JSX.Element => {
  return (
    <>
      <div
        className="fixed w-250 h-200 grid grid-rows-10 gap-3 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-white shadow-lg rounded-2xl z-50 "
        id="container-profil-page"
      >
        <h1 className="row-span-1">notifkasi</h1>

        <ul className="row-span-8 overflow-y-auto p-2"></ul>
        <button
          onClick={() => setClose(false)}
          className="row-span-1 button-form"
        >
          tutup
        </button>
      </div>
    </>
  );
};
