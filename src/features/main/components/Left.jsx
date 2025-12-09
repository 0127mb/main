import React from "react";
import video from "../assets/video.png";
import data from "./Data";

export default function Left() {
  return (
    <>
   <div className="left">   <div className="box1">
        <div className="little">
          <h3>Kun o‘yini</h3>
          <a href="">korish </a>
        </div>
        <img src={video} alt="" />
      </div>
      <div className="div">
        <h3>
          {" "}
          <img src={data[0].goodimg} alt="" /> {data[0].mememberofchempionship}
        </h3>
        <img src={data[0].between} alt="" />
        <h3>
          {" "}
          {data[0].mememberofchempionship2} <img src={data[0].badimg} alt="" />{" "}
        </h3>
      </div>
      <div className="reyting">
        <div className="contenir">
          <h2>Reyting</h2>
          <a href="">Barchasi</a>
        </div>
        <ol>
          <li>
            <div className="lidiv">
              {" "}
              <p>
                {data[1].king} {data[1].name}
              </p>
              <p className="plus">
                <img src={data[1].up} alt="" /> {data[1].number}
              </p>
            </div>
            <div className="lidiv2">
              <p>{data[1].total}</p>
              <p className="plus"> {data[1].plus}</p>
            </div>
          </li>
          </ol>
          <ol>
            <li>
            <div className="lidiv">
              {" "}
              <p>
                {data[2].king} {data[2].name}
              </p>
              <p className="plus">
                <img src={data[2].up} alt="" /> {data[2].number}
              </p>
            </div>
            <div className="lidiv2">
              <p>{data[2].total}</p>
              <p className="plus"> {data[2].plus}</p>
            </div>
          </li>
          </ol>
          <ol>
            <li>
            <div className="lidiv">
              {" "}
              <p>
                {data[3].king} {data[3].name}
              </p>
              <p className="plus">
                <img src={data[3].up} alt="" /> {data[3].number}
              </p>
            </div>
            <div className="lidiv2">
              <p>{data[3].total}</p>
              <p className="plus"> {data[3].plus}</p>
            </div>
          </li>
          </ol> 
          <ol>
            <li>
            <div className="lidiv">
              {" "}
              <p>
                {data[4].king} {data[1].name}
              </p>
              <p className="plus">
                <img src={data[4].up} alt="" /> {data[4].number}
              </p>
            </div>
            <div className="lidiv2">
              <p>{data[4].total}</p>
              <p className="plus"> {data[4].plus}</p>
            </div>
          </li>
          </ol>
          <ol>
            <li>
            <div className="lidiv">
              {" "}
              <p>
                {data[5].king} {data[5].name}
              </p>
              <p className="plus">
                <img src={data[5].up} alt="" /> {data[5].number}
              </p>
            </div>
            <div className="lidiv2">
              <p>{data[5].total}</p>
              <p className="plus"> {data[5].plus}</p>
            </div>
          </li>
        </ol>
      </div></div>
    </>
  );
}
