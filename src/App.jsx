import axios from "axios";
import React, { lazy, Suspense, useEffect, useState } from "react";

const ProductList = lazy(() => import("./components/ProductList"));

const App = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
    const [limit, setLimit] = useState(6);
    const [loadingMore, setLoadingMore] = useState(false);


  const fetchData = async (limit) => {
    try {
      const respose = await axios.get(
        `https://fakestoreapi.com/products?limit=${limit}`
      );
      setData(respose.data);
    } catch (err) {
      console.log("Error fetching data: ", err);
    }
  };

  useEffect(() => {
    fetchData(limit);
  }, [limit]);


    useEffect(() => {
      const handleScroll = () => {
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 100;

        if (nearBottom && !loadingMore && data.length < 20) {
          setLoadingMore(true);
          setTimeout(() => {
            setLimit((prev) => prev + 6);
            setLoadingMore(false);
          }, 1000); // Simulate network delay
        }
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, [loadingMore, data.length]);


  return (
    <>
      <div>
        <input
          type="text"
          placeholder="search"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <Suspense fallback={<p>Loading....</p>}>
        <ProductList data={data} search={search} />
      </Suspense>
    </>
  );
};

export default App;
