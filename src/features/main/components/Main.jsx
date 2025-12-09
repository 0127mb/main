import React from "react";
import data from "./Data";
import libary from "../assets/libary.png";
import course from "../assets/kurslar.png"; 


export default function Main() {
  return (
    <>
      <div className="box">
        <img src={libary} alt="" />
        <img src={course} alt="" className="course" />
      </div>
      <div className="main5">
        <div className="finished">
          <div className="div69">
            <div className="p0">
              {" "}
              <h3>Yakunlangan o‘yinlar</h3>
              <a href="">Barchasi</a>
            </div>
            <div className="p">
              <div className="p1">
                <p>O‘yinchilar</p>
              </div>
              <div className="p3">
                <p>natija</p>
                <p>o‘yin Turi</p>
                <p>Yurishlar</p>
              </div>
              <div className="p4">
                <p>SANA</p>
              </div>
            </div>
          </div>
        </div>
        <ol className="ol">
          <li>
            <div className="div79">
              <h3>
                {" "}
                <img src={data[6].award} alt="" />
                {data[6].memember}
              </h3>
              <h3>
                <img src={data[6].fail} alt="" />
                {data[6].failmemember}
              </h3>
            </div>
            <div className="div80 data1">
              <p>{data[6].overall}</p>

              <p>{data[6].owerall2}</p>
            </div>
            <div className="div81 data01">
              <p>{data[6].score}</p>
              <p>{data[6].failscore}</p>
            </div>
            <h2 className="datah2">
              <img src={data[6].typeofgame} alt="" />
              {data[6].textname}
            </h2>
            <p className="datap1">{data[6].gone}</p>
            <p className="datap2">{data[6].date}</p>
          </li>
        </ol>
        <ol className="ol">
          <li>
            <div className="div79">
              <h3>
                {" "}
                <img src={data[7].award} alt="" />
                {data[7].memember}
              </h3>
              <h3>
                <img src={data[7].fail} alt="" />
                {data[7].failmemember}
              </h3>
            </div>
            <div className="div80 data2" >
              <p>{data[7].overall}</p>

              <p>{data[7].owerall2}</p>
            </div>
            <div className="div81  data3">
              <p>{data[7].score}</p>
              <p>{data[7].failscore}</p>
            </div>
            <h2 className="data3h2" >
              <img src={data[7].typeofgame} alt="" />
             <h2 style={{color:'rgba(130, 204, 39, 1)'}}>{data[7].textname } </h2>
            </h2>
            <p className="data3p">{data[7].gone}</p>
            <p className="data3p2">{data[7].date}</p>
          </li>
        </ol>
        <ol className="ol">
          <li>
            <div className="div79">
              <h3>
                {" "}
                <img src={data[8].award} alt="" />
                {data[8].memember}
              </h3>
              <h3>
                <img src={data[8].fail} alt="" />
                {data[8].failmemember}
              </h3>
            </div>
            <div className="div80 data4">
              <p>{data[8].overall}</p>

              <p>{data[8].owerall2}</p>
            </div>
            <div className="div81  data5">
              <p>{data[8].score}</p>
              <p>{data[8].failscore}</p>
            </div>
            <h2 className="data8" style={{color:"rgba(224, 181, 49, 1)"}}>
              <img src={data[8].typeofgame} alt="" />
              {data[8].textname}
            </h2>
            <p className="data6">{data[8].gone}</p>
            <p className="data7">{data[8].date}</p>
          </li>
        </ol>
        <ol className="ol">
          <li>
            <div className="div79">
              <h3>
                {" "}
                <img src={data[9].award} alt="" />
                {data[9].memember}
              </h3>
              <h3>
                <img src={data[9].fail} alt="" />
                {data[9].failmemember}
              </h3>
            </div>
            <div className="div80 data9">
              <p>{data[9].overall}</p>

              <p>{data[9].owerall2}</p>
            </div>
            <div className="div81 data10">
              <p>{data[9].score}</p>
              <p>{data[9].failscore}</p>
            </div>
            <h2 className="data11"style={{color:"rgba(224, 181, 49, 1)"}}> 
              <img src={data[9].typeofgame} alt="" />
              {data[9].textname}
            </h2>
            <p className="data12">{data[9].gone}</p>
            <p className="data13">{data[9].date}</p>
          </li>
        </ol>
        <ol className="ol">
          <li>
            <div className="div79">
              <h3>
                {" "}
                <img src={data[10].award} alt="" />
                {data[10].memember}
              </h3>
              <h3>
                <img src={data[10].fail} alt="" />
                {data[10].failmemember}
              </h3>
            </div>
            <div className="div80 data14">
              <p>{data[10].overall}</p>

              <p>{data[10].owerall2}</p>
            </div>
            <div className="div81 data15">
              <p>{data[10].score}</p>
              <p>{data[10].failscore}</p>
            </div>
            <h2 className="data16" style={{color:'rgba(130, 204, 39, 1)'}}>
              <img src={data[10].typeofgame} alt="" />
              {data[10].textname}
            </h2>
            <p className="data17">{data[10].gone}</p>
            <p className="data18">{data[10].date}</p>
          </li>
        </ol>
      </div>
      <img src={data[1].img} alt=""  className="newmain"/>
    </>
  );
}
