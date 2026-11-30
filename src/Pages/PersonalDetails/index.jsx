
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { personalDetails } from '../../api'
import dateFormat from '../../utils/dateFormatter'
import "./index.scss"

const index = () => {
    const { id } = useParams();
    const [data, setData] = useState({});

    useEffect(() => {
        personalDetails(id).then((res) => {
            setData(res.data);
        });
    }, [id]);

    return (
        <div className="person-details">

            <div className="left">
                <img
                    src={`https://image.tmdb.org/t/p/original${data.profile_path}`}
                    alt={data.name}
                />
            </div>

            <div className="right">

                <h1>{data.name}</h1>

                <p><b>Biography:</b> {data.biography}</p>

                <p><b>Birthday:</b> {dateFormat(data.birthday)}</p>

                <p><b>Place of Birth:</b> {data.place_of_birth}</p>

                <p><b>Known For:</b> {data.known_for_department}</p>

                <p><b>Popularity:</b> {data.popularity}</p>

                <p><b>Also Known As:</b> {data.also_known_as?.join(", ")}</p>

            </div>

        </div>
    )
}

export default index
