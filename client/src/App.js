import styles from "./App.module.css";
import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import { fetchGames } from "./api/fetch";
import GameCard from "./components/GameCard/GameCard";
import { Tooltip } from "react-tooltip";
import { ReactComponent as NotFound } from "./assets/svg/notfound.svg";

function GamesList() {
  const urlParams = new URLSearchParams(window.location.search);
  const [query, setQuery] = useState(urlParams.get("search") || "");
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);

  const clickTester = () => {
    alert("To be continued....");
  };

  useEffect(() => {
    const loadGames = async (query) => {
      try {
        setLoading(true);
        const response = await fetchGames(query);
        setGames(response.data.games);
      } catch (error) {
        console.error("Failed to fetch games:", error);
      } finally {
        setLoading(false);
      }
    };

    const url = new URL(window.location);
    if (query) {
      url.searchParams.set("search", query);
    } else {
      url.searchParams.delete("search");
    }
    window.history.replaceState({}, "", url);

    loadGames(query);
  }, [query]);

  return (
    <>
      <div className={styles.main}>
        <Header query={query} setQuery={setQuery} clickTester={clickTester} />
        <div className={styles.content_wrapper}>
          <div className={styles.results_found}>
            <p>
              Results found:<span>{games.length}</span>
            </p>
          </div>
          {loading ? (
            <div className={styles.loading}>
              <span className={styles.loader}></span>
            </div>
          ) : games.length === 0 ? (
            <div className={styles.not_found_wrapper}>
              <NotFound />
              <p>Sorry, we could not find any match to:</p>
              <p className={styles.request}>{query}</p>
              <p>
                Please check your spelling, try different keywords, or browse
                our product catalog.
              </p>
            </div>
          ) : (
            <div className={styles.cards_wrapper}>
              {games.map((game) => {
                return (
                  <GameCard
                    key={game.id}
                    title={game.title}
                    price={game.price}
                    img={game.img_url}
                    device={game.device}
                    region={game.region}
                    discount={game.discount}
                    cashback={game.cashback}
                    likes={game.like_count}
                    platform={game.platform}
                    clickTester={clickTester}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
      <Tooltip id="price-tooltip" className={styles.tooltip}>
        Price is not final. Service fee applies at checkout.
      </Tooltip>
      <Tooltip id="like-tooltip" className={styles.tooltip}>
        Times wishlisted
      </Tooltip>
    </>
  );
}

export default GamesList;
