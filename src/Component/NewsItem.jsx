import React from 'react'

export default function NewsItem(props) {
    return (
        <>
            <div className="card ">
                <img src={props.pic ??"/images/No_Image_Available.jpg"} height={200} className="card-img-top" alt="..."/>
                    <div className="card-body">
                        <h5 className="card-title">{props.title}</h5>
                        <div className="source">
                            <p>{props.source?.slice(0,15)}</p>
                            <p>{new Date(props.date).toLocaleDateString()}</p>
                        </div>
                        <p className="card-text">{props.description}</p>
                        <a href={props.url} className="btn btn-secondary w-100"target='_blank' >
                            Read Full Article
                        </a>
                    </div>
            </div>
        </>
    )
}
