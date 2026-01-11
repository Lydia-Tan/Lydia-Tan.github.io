"use client"
import React, {useState} from "react";
import {useRouter} from "next/navigation";

export default function Home() {
  const [image, setImage] = useState("/doorclose.png");
  const router = useRouter();

  return (
    <div>
      <main>
        {/* <div className="toggleNightDay">
            <img src="favicon.ico" alt="toggle light mode" id ="lightmode"/>
            <img src="favicon.ico" alt="toggle dark mode" id ="darkmode"/>
        </div> */}

        <div id="scene">
          <div className="house-wrapper">
            <img src="homebase.png" id = "housebase"/>

            <div className = "greeting-text">
              <h1>hello, i'm lydia</h1>
              <p>click the door to enter</p>
            </div>

            <div className="door"
              onMouseEnter={() => {
                  setImage("/dooropen.png")
                }}
              onMouseOut={() => {
                  setImage("/doorclose.png")  
                }}
              onClick={() => router.push("/home")}>
                <img id="doorClicker" src={image}/>
            </div>
          </div>
        </div>
        
      </main>
    </div>
  );
}
