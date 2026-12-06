
import HLSPlayer from "./HLSPlayer";

export default function VidCheck() {

 

  return (
    <>
      <h1>Hello World</h1>

      {Array.from({ length: 900 }, (_, index) => {

        
        const data = "http://103.175.73.12:8080/live/"+index+"/"+index+"_0.m3u8";

        return (
          <div key={index}>
            <h2>Player {index + 1}{data}</h2>
                <video src={data} controls playsInline preload="none"/>
                <a href={data} target="_blank" style={{color:'brown'}}>go to</a>
            {/* <HLSPlayer src={data} /> */}
          </div>
        );
      })}
    </>
  );
}












// export default function VidCheck(){
//     return(
//         <>
//         <h1>Hello Worls</h1>


//         {
//             for (let index = 0 index < 100; index++) {
//                 <h1>hello</h1>
                
//             }
//         }
//         </>
//     )
// }