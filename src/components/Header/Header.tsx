import classes from "./Header.module.scss";

function Header() {
  return (
    <header className={classes.header}>
      {/* Тут реалізувати Переключення між досками  */}
      <div className={classes.header__logoContainer}>
        <img src="/image/logo.png" alt="logo" className={classes.logo} />
        <div className={classes.appNameBlock}>
          <h4 className={classes.header__title}>DoneMaybe</h4>
          <p className={classes.header__descroption}>
            Аpp to controll your tasks/
          </p>
        </div>
      </div>
      {/* Тут реалізувати пошук по таблицям і таскам */}
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
          <svg
            className="w-4 h-4 text-body"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-width="2"
              d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>
        <input
          type="input"
          id="search"
          className="block w-full p-3 ps-9 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
          placeholder="Search"
          required
        />
        <button
          type="button"
          className="absolute end-1.5 bottom-1.5 text-green-400 bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none"
        >
          Search
        </button>
      </div>
      {/* Тут реалізувати Тут налаштування конкретної дошки + користувачів які в ній  */}
      <button>Settings</button>
    </header>
  );
}

export default Header;
