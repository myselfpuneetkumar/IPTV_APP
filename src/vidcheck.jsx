
import HLSPlayer from "./HLSPlayer";

export default function VidCheck() {

 

  return (
    <>
      <h1>Hello World</h1>

      {Array.from({ length: 99 }, (_, index) => {
        const alphabet = String.fromCharCode(97 + index);

        
        // const data = "http://103.175.73.12:8080/live/"+index+"/"+index+"_0.m3u8";
        const data = "http://maxotts.maxdigitaltv.com/x-media/C1"+index+"/master.m3u8";
        // const data = "http://58.147.140.106:8000/play/a0k"+alphabet+"/index.m3u8";
          //  http://58.147.140.106:8000/play/a0fd/index.m3u8
          // http://maxotts.maxdigitaltv.com/x-media/C103/master.m3u8
        return (
          <div key={index}>
            {/* <h2>Player {index + 1}{data}</h2> */}
            <h2>{data}</h2>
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