import { useState, useEffect } from 'react'
import NewsItem from '../Component/NewsItem'
import { Link, useSearchParams } from "react-router-dom";
import InfiniteScroll from 'react-infinite-scroll-component';



export default function HomePage() {
    let [q, setQ] = useState('All')
    let [articles, setArticles] = useState([])
    let [totalResults, setTotalResults] = useState(0)

    let [page, setPage] = useState(1)


    let [lang, setLang] = useState('hi')
    let [searchParams] = useSearchParams()

    async function getAPIData(q, lang) {

        let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&language=${lang}&pageSize=24&page=1&sortBy=publishedAt&apiKey=11464003fe6c4b318f938f29c8cf5680`)
        response = await response.json()
        if (response.status === "ok") {
            setArticles(response.articles)
            setTotalResults(response.totalResults)
        }
    }

    async function fetchMore() {
        setPage(page + 1)
        let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&language=${lang}&pageSize=24&page=${page}&sortBy=publishedAt&apiKey=11464003fe6c4b318f938f29c8cf5680`)
        response = await response.json()
        if (response.status === "ok") {
            setArticles(articles.concat(response.articles))
        }
    }

    useEffect(() => {
        (() => {
            let q = searchParams.get('q') ?? 'All'
            let lang = searchParams.get('lang') ?? 'hi'
            setQ(q)
            setLang(lang)
            getAPIData(q, lang)

        })()
    }, [searchParams])
    return (

        <div className="container-fluid my-3">
            <h3 className='bg-dark text-white p-2 text-center'>News Articles related to {q}</h3>

            <InfiniteScroll
                dataLength={articles.length}
                next={fetchMore}
                hasMore={articles.length < totalResults}
                loader={
                    <div className= "my-5 text-center">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                }
                endMessage={<p style={{ textAlign: 'center' }}>All items loaded.</p>}
            >

                <div className="row">
                    {
                        articles.map((item, index) => {
                            return <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 " key={index}>
                                <NewsItem
                                    source={item.source?.name ?? ""}
                                    //    optional chaining and nullish coalescing operator
                                    //optional chaining is used to access the property of an object that may be null or undefined. It allows yo
                                    //  to safely access nested properties without having to check if each level of the object exists.
                                    //nullish coalescing operator is used to provide a default value when the left-hand side of the operator is null or undefined. 
                                    // It returns the right-hand side value if the left-hand side is null or undefined, otherwise it returns the left-hand side value.
                                    title={item.title}
                                    description={item.description}
                                    url={item.url}
                                    pic={item.urlToImage}
                                    date={item.publishedAt}


                                />
                            </div>
                        })
                    }
                </div>
            </InfiniteScroll>
        </div>

    )
}

