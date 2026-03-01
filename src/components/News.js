//     // CLASS BASED PROGRAME


// // COMMENT KARNA HAI JIS LINE KE LAST MAI ADITYA LIKHA HAI
// // COMMENT KARNA HAI USKO JAHA SE ABHISHEK LIKHA HUA HAI AND LAST MAI ADITYA LIKHA HAI VO PURA PART COMMENT HO GA


// import React, { Component } from "react";
// import NewsItem from "./NewsItem";
// import Spinner from "./Spinner";
// import PropTypes from "prop-types";
// import InfiniteScroll from "react-infinite-scroll-component";

// export class News extends Component {
//   static defaultProps = {
//     country: "in",
//     pageSize: 8,
//     category: "general",
//   };
//   static propTypes = {
//     country: PropTypes.string,
//     pageSize: PropTypes.number,
//     category: PropTypes.string,
//   };
//   capitalizeFirstLetter = (string) => {
//     return string.charAt(0).toUpperCase() + string.slice(1);
//   };
//   constructor(props) {
//     super(props);

//     this.state = {
//       articles: [],
//       loading: false,
//       page: 1,
//       totalResult:0
//     };
//     document.title = `${this.capitalizeFirstLetter(
//       this.props.category
//     )} - NewsMonkey`;
//   }
//   async updateNews() {
//     this.props.setProgress(10);
//     const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
//     this.setState({ loading: true });
//     let data = await fetch(url);
//     // this.props.setProgress(30); ADITYA
//     let parsedData = await data.json();
//     // this.props.setProgress(70);  ADITYA

//     this.setState({
//       articles: parsedData.articles,
//       totalResults: parsedData.totalResults,
     
//       loading: false,
//     });
//     this.props.setProgress(1000);
//   }

//   async componentDidMount(pageNo) {
//     //                  ABHISHEK
//     // console.log("cdm");

//     // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=e1ddeffcf44f4a1980d4830023fba486&page=1&pageSize=${this.props.pageSize}`;
//     // this.setState({ loading: true });
//     // let data = await fetch(url);
//     // let parsedData = await data.json();
//     // console.log(parsedData);
//     // this.setState({
//     //   articles: parsedData.articles,
//     //   totalResults: parsedData.totalResults,
//     //   loading: false,
//     // });                ADITYA
//     this.updateNews();
//   }

//   handlePrevClick = async () => {
//     //                      ABHISHEK
//     // console.log("previous");
//     // let url = `https://newsapi.org/v2/top-headlines?country=${
//     //   this.props.country
//     // }&category=${
//     //   this.props.category
//     // }&apiKey=e1ddeffcf44f4a1980d4830023fba486&page=${
//     //   this.state.page - 1
//     // }&pageSize=${this.props.pageSize}`;
//     // this.setState({ loading: true });
//     // let data = await fetch(url);
//     // let parsedData = await data.json();
//     // console.log(parsedData);
//     // this.setState({
//     //   page: this.state.page - 1,
//     //   articles: parsedData.articles,
//     //   loading: false,
//     // });                  ADITYA
//     this.setState({ page: this.state.page - 1 });
//     this.updateNews();
//   };
//   handleNextClick = async () => {
//     //                      ABHISHEK
//     // console.log("Next");
//     // if (
//     //   !(
//     //     this.state.page + 1 >
//     //     Math.ceil(this.state.totalResults / this.props.pageSize)
//     //   )
//     // ) {
//     //   let url = `https://newsapi.org/v2/top-headlines?country=${
//     //     this.props.country
//     //   }&category=${
//     //     this.props.category
//     //   }&apiKey=e1ddeffcf44f4a1980d4830023fba486&page=${
//     //     this.state.page + 1
//     //   }&pageSize=${this.props.pageSize}`;
//     //   this.setState({ loading: true });
//     //   let data = await fetch(url);
//     //   let parsedData = await data.json();
//     //   this.setState({
//     //     page: this.state.page + 1,
//     //     articles: parsedData.articles,
//     //     loading: false,
//     //   });
//     // }                   ADITYA
//     this.setState({ page: this.state.page + 1 });
//     this.updateNews();
//   };
//   fetchMoreData = async() => {
//         this.setState({page: this.state.page + 1});
//         const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
//     // this.setState({ loading: true });   ADITYA
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     console.log(parsedData);
//     this.setState({
//       articles: this.state.articles.concat(parsedData.articles),ji                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               
//       totalResults: parsedData.totalResults,
     
//       // loading: false,      ADITYA  
//     });

//   };
  
//   render() {
//     return (
//       <div className="container my-3">
//         <h1 className="text-center" style={{ margin: "35px 0px" }}>
//           NewsMonkey - Top Headlines from{" "}
//           {this.capitalizeFirstLetter(this.props.category)}
//           Headlines
//         </h1>
//         {this.state.loading && <Spinner />}
//         <InfiniteScroll
//           dataLength={this.state.articles.length}
//           next={this.fetchMoreData}
//           hasMore={this.state.articles.length!== this.state.totalResults}
//           // loader={<Spinner/>}   ADITYA
//         >
//           <div className="container">
//           <div className="row">
//             {this.state.articles.map((element) => {
//               // {!this.state.loading && this.state.articles.map((element) => {   ADITYA
//               return (
//                 <div className="col-md-4" key={element.url}>
//                   <NewsItem
//                     title={element.title ? element.title.slice(0, 45) : ""}
//                     description={
//                       element.description
//                         ? element.description.slice(0, 80)
//                         : ""
//                     }
//                     imageUrl={element.urlToImage}
//                     newsUrl={element.url}
//                     author={element.author}
//                     data={element.publishedAt}
//                     source={element.source.name}
//                   />
//                 </div>
                
//               );
//             })}
//           </div>
//           </div>
//         </InfiniteScroll>
//                          {/* ABHISHEK */}
//         {/* <div className="container  d-flex justify-content-between">
//           <button
//             disabled={this.state.page <= 1}
//             type="button"
//             className="btn btn-dark"
//             onClick={this.handlePrevClick}
//           >
//             {" "}
//             &larr; Previous
//           </button>
//           <button
//             disabled={
//               this.state.page + 1 >
//               Math.ceil(this.state.totalResults / this.props.pageSize)
//             }
//             type="button"
//             className="btn btn-dark"
//             onClick={this.handleNextClick}
//           >
//             {" "}
//             Next &rarr;
//           </button>
//         </div> */}
//                          {/* ADITYA */}
//       </div>
//     );
//   }
// }

// export default News;






// FUNCTION BASED PROGRAME




// import React, {useEffect, useState, useCallback} from "react";
// import NewsItem from "./NewsItem";
// import Spinner from "./Spinner";
// import PropTypes from "prop-types";
// import InfiniteScroll from "react-infinite-scroll-component";

// const News = (props)=> {
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(true)
//   const [ page, setPage] = useState(1)
//   const [totalResults, setTotalResults] = useState(0)

//    const capitalizeFirstLetter = (string) => {
//     return string.charAt(0).toUpperCase() + string.slice(1);
//       };
    
  
//   const updateNews = useCallback(async ()=> {
//     props.setProgress(10);
//     const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
//     setLoading(true)
//     let data = await fetch(url);
//     props.setProgress(30);
//     let parsedData = await data.json();
//     props.setProgress(70);
//     setArticles(parsedData.articles)
//     setTotalResults(parsedData.totalResults)
//     setLoading(false)

   
//     props.setProgress(100);
//   }, [props, page]) ;

// useEffect(() => {
//     updateNews();
//   } ,[updateNews]);
  
  
  

//   // const handlePrevClick = async () => {
   
//   //   setPage(page-1)
//   //   updateNews()
//   // }
//   // const handleNextClick = async () => {
//   //  setPage(page+1)
//   //   updateNews()
//   // };
//   const fetchMoreData = async () => {
//       setPage(page + 1)
//       const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
    
    
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     console.log(parsedData);
//     setArticles(articles.concat(parsedData.articles))
//     setTotalResults(parsedData.totalResults)
    
//   };
//     return (
//       <>
      
//         <h1 className="text-center" style={{ margin: "35px 0px" }}>
//           NewsMonkey - Top 
//           {capitalizeFirstLetter(props.category)}
//           Headlines
//         </h1>
//         {loading && <Spinner />}
        
//         <InfiniteScroll
//           dataLength={articles.length }
//           next={fetchMoreData}
//           hasMore={articles.length !== totalResults}
//           loader = {<Spinner />}
//         >
//           <div className="container">
//           <div className="row">
//             {articles.map((element) => {
             
//               return (
//                 <div className="col-md-4" key={element.url}>
//                   <NewsItem
//                    title={element.title || ""}
//                    description={element.description || ""}
//                     imageUrl={element.urlToImage}
//                     newsUrl={element.url}
//                     author={element.author}
//                     date={element.publishedAt}
//                     source={element.source.name}
//                   />
//                 </div>
                
//                   )
//             })}
//           </div>
//           </div>
//         </InfiniteScroll>
//                 </>      
      
//     );
  
// }
// News.defaultProps = {
//   country: "in",
//   pageSize: 8,
//   category: "general",
// };
// News.propTypes = {
//   country: PropTypes.string,
//   pageSize: PropTypes.number,
//   category: PropTypes.string,
//   // apiKey: PropTypes.string.isRequired,
//   // setProgress: PropTypes.func.isRequired,

// }

// export default News;


// abhishek aditya


// import React, { useEffect, useState } from 'react';
// import NewsItem from './NewsItem';
// import Spinner from './Spinner';
// import PropTypes from 'prop-types';
// import InfiniteScroll from 'react-infinite-scroll-component';

// const News = (props) => {
//     const [articles, setArticles] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [page, setPage] = useState(1);
//     const [totalResults, setTotalResults] = useState(0);

//     const capitalizeFirstLetter = (string) => {
//         return string.charAt(0).toUpperCase() + string.slice(1);
//     };

//     const updateNews = async () => {
//         try {
//             console.log("API Key:", props.apiKey);
//             props.setProgress(10);
//             const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
//             setLoading(true);
            
//             let data = await fetch(url);
//             props.setProgress(30);
//             let parsedData = await data.json();
//             props.setProgress(70);
//             setArticles(parsedData.articles || []); // Ensure it's an array
//             setTotalResults(parsedData.totalResults || 0);
//             setLoading(false);
//             props.setProgress(100);
//         } catch (error) {
//             console.error("Failed to fetch news articles:", error);
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         document.title = `${capitalizeFirstLetter(props.category)} - NewsMonkey`;
//         updateNews();
//         // eslint-disable-next-line
//     }, [ props.category]);

    

//     const fetchMoreData = async () => {
//         try {
//             const nextPage = page + 1;
//             const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${nextPage}&pageSize=${props.pageSize}`;
//             setPage(nextPage);
//             let data = await fetch(url);
//             let parsedData = await data.json();
//             // setArticles([...articles, ...(parsedData.articles || [])]); // Ensure it's an array
//             setArticles((prevArticles) => [...prevArticles, ...(parsedData.articles || [])]); // Ensure it's an array
//             setTotalResults(parsedData.totalResults || 0);
//         } catch (error) {
//             console.error("Failed to fetch more news articles:", error);
//         }
//     };

//     return (
//         <>
//             <h1 className="text-center" style={{ margin: '35px 0px', marginTop: '90px' }}>
//                 NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines
//             </h1>
//             {loading && <Spinner />}
//             <InfiniteScroll
//                 dataLength={articles.length}
//                 next={fetchMoreData}
//                 hasMore={articles.length !== totalResults}
//                 loader={<Spinner />}
//             >
//                 <div className="container">
//                     <div className="row">
//                         {articles.map((element) => {
//                             return (
//                                 <div className="col-md-4" key={element.url}>
//                                     <NewsItem
//                                         title={element.title || ""}
//                                         description={element.description || ""}
                                        
//                                         imageUrl={element.urlToImage}
//                                         newsUrl={element.url}
//                                         author={element.author}
//                                         date={element.publishedAt}
//                                         source={element.source.name}
//                                     />
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </InfiniteScroll>
//         </>
//     );
// };

// News.defaultProps = {
//     country: 'in',
//     pageSize: 8,
//     category: 'general',
// };

// News.propTypes = {
//     country: PropTypes.string,
//     pageSize: PropTypes.number,
//     category: PropTypes.string,
//     apiKey: PropTypes.string.isRequired,
//     setProgress: PropTypes.func.isRequired,
// };

// export default News;


import { useEffect, useState, useCallback } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

const News = ({ country, category, apiKey, pageSize, setProgress }) => {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  

  // (debug logs removed)

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const fetchNews = useCallback(async (currentPage) => {
    setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}&page=${currentPage}&pageSize=${pageSize}`;
    setProgress(30);

    try {
      const response = await fetch(url);
      const parsedData = await response.json();
      setProgress(70);

      if (currentPage === 1) {
        setArticles(parsedData.articles || []);
      } else {
        setArticles((prevArticles) => [...prevArticles, ...(parsedData.articles || [])]);
      }

      setTotalResults(parsedData.totalResults || 0);
      setProgress(100);
    } catch (err) {
      console.error("Error fetching news:", err);
      setProgress(100);
    }
  }, [apiKey, country, category, pageSize, setProgress]);

  useEffect(() => {
    fetchNews(page);
  }, [fetchNews, page]);

  const fetchMoreData = () => setPage((prevPage) => prevPage + 1);

  return (
    <>
      <h1 className="text-center" style={{ margin: "35px 0px" }}>
        NewsMonkey - Top {capitalizeFirstLetter(category)} Headlines
      </h1>

      {/* debug removed */}

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length !== totalResults}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row">
            {articles.map((element, index) => (
              <div className="col-md-4" key={element.url || `${element.title}-${index}`}>
                <NewsItem
                  title={element.title || ""}
                  description={element.description || ""}
                  imageUrl={element.urlToImage || "https://tse2.mm.bing.net/th/id/OIP.ACgctIqzmc7BqD5Tt29tOAHaEK?pid=Api&P=0&h=180" }
                  newsUrl={element.url}
                  author={element.author || "Unknown"}
                  date={element.publishedAt}
                  source={element.source?.name}
                />
              </div>
            ))}
          </div>
        </div>       
      </InfiniteScroll>
    </>
  );
};

News.defaultProps = {
  country: "us",
  pageSize: 8,
  category: "general",
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  apiKey: PropTypes.string.isRequired,
  setProgress: PropTypes.func.isRequired,
};

export default News;
