import styles from "./Header.module.css";
import Logo from "../../assets/svg/logoFull.svg";
import {
  XLg,
  Search,
  SuitHeart,
  Cart3,
  Person,
  List,
} from "react-bootstrap-icons";
import LtFlag from "../../assets/svg/lithuania.svg";
import { useEffect, useState } from "react";

const Header = ({ query, setQuery, clickTester }) => {
  const [inputValue, setInputValue] = useState(query);
  const [screenWidth, setScreenWidth] = useState(0);

  useEffect(() => {
    const resize = () => setScreenWidth(window.innerWidth);

    resize();

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <header className={styles.header}>
      {screenWidth < 1025 && (
        <button
          aria-label="Open menu"
          className={styles.menu_bttn}
          onClick={() => clickTester()}
        >
          <List className={styles.menu_icon} />
        </button>
      )}
      <div className={styles.header_con}>
        <a className={styles.logo_wrapper} href="/">
          <img src={Logo} className={styles.logo} alt="Logo"></img>
        </a>
        <div className={styles.search_wrapper}>
          {screenWidth > 768 ? (
            <div className={styles.search_input_wrapper}>
              <Search className={styles.search_icon} />
              <input
                id="search"
                type="search"
                placeholder="Search for games, top-ups and more"
                autoComplete="off"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setQuery(inputValue.trim());
                  }
                }}
                className={styles.search_input}
              />
              {inputValue && (
                <button
                  aria-label="Clear search"
                  onClick={() => {
                    setInputValue("");
                    setQuery("");
                  }}
                  className={styles.clear_button}
                >
                  <XLg className={styles.clear_icon} />
                </button>
              )}
            </div>
          ) : (
            <button
              className={styles.search_bttn}
              aria-label="Open search"
              onClick={() => clickTester()}
            >
              <Search className={styles.search_icon} />
            </button>
          )}
        </div>
        {screenWidth > 1024 && (
          <button
            onClick={() => clickTester()}
            className={styles.language_bttn}
            aria-label="Change language and currency"
          >
            <div className={styles.language_selector_wrapper}>
              <span className={styles.country_flag}>
                <img src={LtFlag} alt="Lithuania" />
              </span>
              <span className={styles.lang_curr_wrapper}>
                <span className={styles.language}>English EU</span>
                <span className={styles.border}></span>
                <span className={styles.currency}>EUR</span>
              </span>
            </div>
          </button>
        )}
        <div className={styles.wishlist_wrapper}>
          <a href="/" className={styles.wishlist} aria-label="Wishlist">
            <SuitHeart className={styles.wishlist_icon} />
          </a>
        </div>
        <div className={styles.cart_wrapper}>
          <button
            onClick={() => clickTester()}
            className={styles.cart}
            aria-label="Shopping cart"
          >
            <Cart3 className={styles.cart_icon} />
          </button>
        </div>
        <div className={styles.login_reg_wrapper}>
          {screenWidth > 1024 ? (
            <>
              <a href="/" className={styles.login}>
                <Person className={styles.login_icon} />
                Login
              </a>
              <span className={styles.log_reg_border}>&nbsp;|&nbsp;</span>
              <a href="/" className={styles.register}>
                Register
              </a>
            </>
          ) : (
            <button
              onClick={() => clickTester()}
              aria-label="Open account menu"
              className={styles.login_register_bttn}
            >
              <Person className={styles.login_icon} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
